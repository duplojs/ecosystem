import { createServer, type ServerResponse, type IncomingMessage } from "node:http";
import * as BITE from "@duplojs/BITE";

const encoders = BITE.createEncoderSets([BITE.stringEncoder, BITE.objectEncoder, BITE.numberEncoder]);
const decoders = BITE.createDecoderSets([
	BITE.stringDecoder,
	BITE.objectDecoder,
	BITE.numberDecoder,
	BITE.stringCacheDecoder,
]);

function receiveJson(request: IncomingMessage): Promise<unknown> {
	return new Promise((resolve, reject) => {
		let body = "";

		request.setEncoding("utf8");

		request.on("data", (chunk: string) => {
			body += chunk;
		});

		request.once("error", reject);

		request.once("end", () => {
			try {
				resolve(JSON.parse(body, reviver));
			} catch (error) {
				reject(error as Error);
			}
		});
	});
}

export function receiveBite(
	request: IncomingMessage,
): Promise<unknown> {
	const decoder = BITE.createDecodeSyncStream(decoders);

	return new Promise((resolve, reject) => {
		request.on("data", (chunk: Uint8Array) => {
			try {
				decoder.push(chunk);
			} catch (error) {
				reject(error as Error);
				request.destroy();
			}
		});

		request.once("end", () => {
			try {
				resolve(decoder.finish());
			} catch (error) {
				reject(error as Error);
			}
		});

		request.once("error", reject);
		request.once("close", () => {
			if (!request.readableEnded) {
				reject(new Error("Request closed"));
			}
		});
	});
}

export function sendBite(
	response: ServerResponse,
	value: unknown,
): Promise<void> {
	const encoder = BITE.createEncodeSyncStream(value, encoders);

	return new Promise((resolve, reject) => {
		response.once("error", reject);
		response.once("finish", resolve);
		response.once("close", () => {
			if (!response.writableFinished) {
				reject(new Error("Response closed"));
			}
		});

		function flush() {
			try {
				let chunk: Uint8Array | undefined = undefined;

				while ((chunk = encoder.pull()) !== undefined) {
					if (!response.write(chunk)) {
						response.once("drain", flush);
						return;
					}
				}

				response.end();
			} catch (error) {
				reject(error as Error);
				response.destroy();
			}
		}

		flush();
	});
}

export function replacer(
	this: Record<string, unknown>,
	key: string,
	value: unknown,
): unknown {
	return this[key] instanceof Date
		? { $date: value }
		: value;
}

export function reviver(key: string, value: unknown): unknown {
	return value !== null
		&& typeof value === "object"
		&& "$date" in value
		&& typeof value.$date === "string"
		? new Date(value.$date)
		: value;
}

export async function startTransferServer() {
	const server = createServer((request, response) => {
		const handleRequest = async() => {
			if (request.method !== "POST") {
				response.writeHead(405).end();
				return;
			}

			if (request.url === "/bite") {
				const value = await receiveBite(request);
				response.setHeader("content-type", "application/octet-stream");
				await sendBite(response, value);
			} else if (request.url === "/json") {
				const value: unknown = await receiveJson(request);
				response.setHeader("content-type", "application/json");
				response.end(JSON.stringify(value, replacer));
			} else {
				response.writeHead(404).end();
			}
		};

		void handleRequest().catch((error: unknown) => {
			if (response.headersSent) {
				response.destroy(error instanceof Error ? error : new Error(String(error)));
			} else {
				response.writeHead(500).end(String(error));
			}
		});
	});

	await new Promise<void>((resolve, reject) => {
		server.once("error", reject);
		server.listen(0, "127.0.0.1", () => {
			server.off("error", reject);
			resolve();
		});
	});

	const address = server.address();
	if (!address || typeof address === "string") {
		server.close();
		throw new Error("Expected a TCP address for the integration server.");
	}

	return {
		url: `http://127.0.0.1:${address.port}`,
		async close() {
			await new Promise<void>((resolve, reject) => {
				server.close((error) => {
					if (error) {
						reject(error);
					} else {
						resolve();
					}
				});
				server.closeAllConnections();
			});
		},
	};
}

export async function transferBite(url: string, value: unknown): Promise<unknown> {
	const options: RequestInit & { duplex: "half" } = {
		method: "POST",
		headers: { "content-type": "application/octet-stream" },
		body: BITE.encodeToReadableStream(value, encoders),
		duplex: "half",
		signal: AbortSignal.timeout(10_000),
	};
	const response = await fetch(`${url}/bite`, options);
	if (!response.ok || !response.body) {
		throw new Error(`BITE request failed: ${response.status}`);
	}

	return BITE.decodeFromReadableStream(response.body, decoders);
}

export async function transferJson(url: string, value: unknown): Promise<unknown> {
	const response = await fetch(`${url}/json`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(value, replacer),
		signal: AbortSignal.timeout(10_000),
	});
	if (!response.ok) {
		throw new Error(`JSON request failed: ${response.status}`);
	}

	return response.text().then((value) => JSON.parse(value, reviver));
}

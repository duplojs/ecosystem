import { createServer, type IncomingMessage } from "node:http";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import * as BITE from "@duplojs/BITE";

const encoders = BITE.createEncoderSets([BITE.stringEncoder, BITE.objectEncoder]);
const decoders = BITE.createDecoderSets([BITE.stringDecoder, BITE.objectDecoder]);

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
				resolve(JSON.parse(body));
			} catch (error) {
				reject(error);
			}
		});
	});
}

export async function startTransferServer() {
	const server = createServer((request, response) => {
		const handleRequest = async() => {
			if (request.method !== "POST") {
				response.writeHead(405).end();
				return;
			}

			if (request.url === "/bite") {
				const value = await BITE.decode(Readable.toWeb(request), decoders);
				response.writeHead(200, { "content-type": "application/octet-stream" });
				await pipeline(Readable.fromWeb(BITE.encode(value, encoders)), response);
			} else if (request.url === "/json") {
				const value: unknown = await receiveJson(request);
				response.writeHead(200, { "content-type": "application/json" });
				response.end(JSON.stringify(value));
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
	// const reader = BITE.encode(value, encoders).getReader();
	// let result = await reader.read();
	// while (result.value !== undefined) {
	// 	console.log(result);
	// 	result = await reader.read();
	// }
	// throw new Error("finish");

	const options: RequestInit & { duplex: "half" } = {
		method: "POST",
		headers: { "content-type": "application/octet-stream" },
		body: BITE.encode(value, encoders),
		duplex: "half",
		signal: AbortSignal.timeout(10_000),
	};
	const response = await fetch(`${url}/bite`, options);
	if (!response.ok || !response.body) {
		throw new Error(`BITE request failed: ${response.status}`);
	}

	return BITE.decode(response.body, decoders);
}

export async function transferJson(url: string, value: unknown): Promise<unknown> {
	const response = await fetch(`${url}/json`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(value),
		signal: AbortSignal.timeout(10_000),
	});
	if (!response.ok) {
		throw new Error(`JSON request failed: ${response.status}`);
	}

	return response.json();
}

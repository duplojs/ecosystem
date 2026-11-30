import * as BITE from "@duplojs/BITE";
import { codecBenchCases } from "./codecBenchCases";

const encoders = BITE.createEncoderSets([BITE.stringEncoder, BITE.objectEncoder]);
const decoders = BITE.createDecoderSets([BITE.stringDecoder, BITE.objectDecoder]);
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();
const encode = BITE.encode;
const decode = BITE.decode;
const benchOptions = {
	time: 1_000,
	iterations: 10,
	warmupTime: 300,
};

async function consumeEncoding(value: unknown): Promise<number> {
	const reader = encode(value, encoders).getReader();
	let byteLength = 0;

	for (;;) {
		const result = await reader.read();
		if (result.done) {
			return byteLength;
		}
		byteLength += result.value.byteLength;
	}
}

function createInput(chunks: readonly Uint8Array[]): ReadableStream<Uint8Array> {
	return new ReadableStream<Uint8Array>({
		start(controller) {
			for (const chunk of chunks) {
				controller.enqueue(chunk);
			}
			controller.close();
		},
	});
}

describe.each(codecBenchCases)("in-memory codec: $name", ({ value }) => {
	let biteChunks: Uint8Array[] = [];
	let jsonBytes = new Uint8Array();

	beforeAll(async() => {
		const chunks: Uint8Array[] = [];
		const reader = encode(value, encoders).getReader();
		for (;;) {
			const result = await reader.read();
			if (result.done) {
				break;
			}
			chunks.push(result.value);
		}
		biteChunks = chunks;
		jsonBytes = textEncoder.encode(JSON.stringify(value));

		const biteResult = await decode(createInput(biteChunks), decoders);
		const jsonResult: unknown = JSON.parse(textDecoder.decode(jsonBytes));
		expect(biteResult).toStrictEqual(value);
		expect(jsonResult).toStrictEqual(value);
	});

	it("compares encoding to UTF-8 bytes", async({ bench }) => {
		await bench.compare(
			bench("BITE encode + consume stream", async() => consumeEncoding(value)),
			bench("JSON stringify + UTF-8 encode", () => textEncoder.encode(JSON.stringify(value)).byteLength),
			benchOptions,
		);
	}, 900_000);

	it("compares decoding prepared UTF-8 bytes", async({ bench }) => {
		await bench.compare(
			bench("BITE decode", async() => decode(createInput(biteChunks), decoders)),
			bench("JSON UTF-8 decode + parse", () => JSON.parse(textDecoder.decode(jsonBytes)) as unknown),
			benchOptions,
		);
	}, 900_000);

	it("compares the complete in-memory round trip", async({ bench }) => {
		await bench.compare(
			bench("BITE round trip", async() => decode(encode(value, encoders), decoders)),
			bench("JSON round trip", () => {
				const bytes = textEncoder.encode(JSON.stringify(value));
				return JSON.parse(textDecoder.decode(bytes)) as unknown;
			}),
			benchOptions,
		);
	}, 900_000);
});

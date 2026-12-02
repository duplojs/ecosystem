import { createDecoderSets, decodeFromReadableStream, objectDecoder, stringDecoder } from "@scripts";

describe("decodeFromReadableStream", () => {
	it.each([
		1,
		2,
		3,
		7,
		100,
	])("decodes nested objects with buffers of %i bytes", async(chunkSize) => {
		const bytes = new Uint8Array([
			11,
			10,
			10,
			0,
			2,
			97,
			97,
			0,
			10,
			10,
			0,
			1,
			65,
			0,
			10,
			10,
			0,
			2,
			98,
			98,
			0,
			11,
			10,
			10,
			0,
			2,
			99,
			99,
			0,
			10,
			10,
			0,
			2,
			195,
			169,
			0,
			0,
			0,
		]);
		const stream = new ReadableStream({
			type: "bytes",
			start(controller) {
				for (let offset = 0; offset < bytes.length; offset += chunkSize) {
					controller.enqueue(bytes.slice(offset, offset + chunkSize));
				}
				controller.close();
			},
		});

		const result = await decodeFromReadableStream(stream, createDecoderSets([stringDecoder, objectDecoder]));

		expect(result).toStrictEqual({
			aa: "A",
			bb: { cc: "é" },
		});
	});
});

import { createDecoderSets, decodeFromReadableStream, numberDecoder, type NumberDecodeOperation } from "@scripts";

describe("numberDecoder", () => {
	it("exposes its identifier and operation", () => {
		expectTypeOf(numberDecoder.operationConstructor).toEqualTypeOf<typeof NumberDecodeOperation>();
		expect(numberDecoder.byteIdentifier).toBe(12);
	});

	it.each([
		{
			expected: 0,
			bytes: [
				12,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
			],
		},
		{
			expected: -0,
			bytes: [
				12,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				128,
			],
		},
		{
			expected: 1,
			bytes: [
				12,
				0,
				0,
				0,
				0,
				0,
				0,
				240,
				63,
			],
		},
		{
			expected: -1,
			bytes: [
				12,
				0,
				0,
				0,
				0,
				0,
				0,
				240,
				191,
			],
		},
		{
			expected: 0.5,
			bytes: [
				12,
				0,
				0,
				0,
				0,
				0,
				0,
				224,
				63,
			],
		},
		{
			expected: -0.1,
			bytes: [
				12,
				154,
				153,
				153,
				153,
				153,
				153,
				185,
				191,
			],
		},
		{
			expected: Number.MAX_SAFE_INTEGER,
			bytes: [
				12,
				255,
				255,
				255,
				255,
				255,
				255,
				63,
				67,
			],
		},
		{
			expected: Number.MIN_SAFE_INTEGER,
			bytes: [
				12,
				255,
				255,
				255,
				255,
				255,
				255,
				63,
				195,
			],
		},
		{
			expected: Number.MIN_VALUE,
			bytes: [
				12,
				1,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
			],
		},
	])("decodes little-endian float64 $expected", async({ bytes, expected }) => {
		const stream = new ReadableStream({
			type: "bytes",
			start(controller) {
				controller.enqueue(new Uint8Array(bytes));
				controller.close();
			},
		});

		const result = await decodeFromReadableStream(stream, createDecoderSets([numberDecoder]));

		expectTypeOf(result).toEqualTypeOf<unknown>();
		expect(result).toBe(expected);
	});
});

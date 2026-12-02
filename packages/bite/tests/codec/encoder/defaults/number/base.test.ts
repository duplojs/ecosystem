import { bufferByteLength, createEncoderSets, encodeToReadableStream, numberEncoder, type NumberEncodeOperation } from "@scripts";

describe("numberEncoder", () => {
	it("exposes the number constructor and operation", () => {
		expectTypeOf(numberEncoder.valueConstructor).toEqualTypeOf<NumberConstructor>();
		expectTypeOf(numberEncoder.operationConstructor).toEqualTypeOf<typeof NumberEncodeOperation>();
		expect(numberEncoder.byteIdentifier).toBe(12);
	});

	it.each([
		{
			value: 0,
			expected: [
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
			value: -0,
			expected: [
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
			value: 1,
			expected: [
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
			value: -1,
			expected: [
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
			value: 0.5,
			expected: [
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
			value: -0.1,
			expected: [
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
			value: Number.MAX_SAFE_INTEGER,
			expected: [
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
			value: Number.MIN_SAFE_INTEGER,
			expected: [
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
			value: Number.MIN_VALUE,
			expected: [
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
	])("writes identifier 12 and a little-endian float64 for $value", async({ value, expected }) => {
		const reader = encodeToReadableStream(value, createEncoderSets([numberEncoder])).getReader();
		const result = (await reader.read()).value!;

		expect(result).toStrictEqual(new Uint8Array(expected));
		expect(result.buffer.byteLength).toBe(bufferByteLength);
		expect((await reader.read()).done).toBe(true);
	});
});

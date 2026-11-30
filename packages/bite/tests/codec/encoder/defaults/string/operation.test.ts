import { createEncoderSets, encode, stringEncoder } from "@scripts";

describe("StringEncodeOperation", () => {
	it.each([
		{
			value: "Hello",
			expectedBufferByteLength: 19,
		},
		{
			value: "é",
			expectedBufferByteLength: 7,
		},
		{
			value: "漢",
			expectedBufferByteLength: 7,
		},
		{
			value: "🌍",
			expectedBufferByteLength: 10,
		},
		{
			value: "\uD800",
			expectedBufferByteLength: 7,
		},
	])("bounds the allocation for $value without truncating UTF-8", async({ value, expectedBufferByteLength }) => {
		const reader = encode(value, createEncoderSets([stringEncoder])).getReader();
		await reader.read();
		const fragment = (await reader.read()).value!;
		const expectedPayload = new TextEncoder().encode(value);

		expect(fragment.buffer.byteLength).toBe(expectedBufferByteLength);
		expect(fragment.subarray(3, -1)).toStrictEqual(expectedPayload);
		expect(fragment[fragment.length - 1]).toBe(0);
		expect((await reader.read()).done).toBe(true);
	});

	it("prefixes a string fragment with the string identifier", async() => {
		const reader = encode("Hello", createEncoderSets([stringEncoder])).getReader();

		expect((await reader.read()).value).toStrictEqual(new Uint8Array([10]));
		expect((await reader.read()).value).toStrictEqual(new Uint8Array([
			10,
			0,
			5,
			72,
			101,
			108,
			108,
			111,
			0,
		]));
		expect((await reader.read()).done).toBe(true);
	});

	it("marks every fragment and preserves the maximum payload length", async() => {
		const reader = encode("A".repeat(65_536), createEncoderSets([stringEncoder])).getReader();

		expect((await reader.read()).value).toStrictEqual(new Uint8Array([10]));
		const firstFragment = (await reader.read()).value!;
		expect(firstFragment.length).toBe(65_538);
		expect(firstFragment.subarray(0, 3)).toStrictEqual(new Uint8Array([10, 255, 255]));
		for (const byte of firstFragment.subarray(3)) {
			expect(byte).toBe(65);
		}
		const lastFragment = (await reader.read()).value!;
		expect(lastFragment.buffer.byteLength).toBe(65_539);
		expect(lastFragment).toStrictEqual(new Uint8Array([
			10,
			0,
			1,
			65,
			0,
		]));
		expect((await reader.read()).done).toBe(true);
	});
});

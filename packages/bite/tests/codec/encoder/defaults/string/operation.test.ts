import { createEncoderSets, encodeToReadableStream, stringEncoder } from "@scripts";

describe("StringEncodeOperation", () => {
	it.each([
		{
			value: "Hello",
			expectedBufferByteLength: 65_536,
		},
		{
			value: "é",
			expectedBufferByteLength: 65_536,
		},
		{
			value: "漢",
			expectedBufferByteLength: 65_536,
		},
		{
			value: "🌍",
			expectedBufferByteLength: 65_536,
		},
		{
			value: "\uD800",
			expectedBufferByteLength: 65_536,
		},
	])("uses the shared buffer for $value without truncating UTF-8", async({ value, expectedBufferByteLength }) => {
		const reader = encodeToReadableStream(value, createEncoderSets([stringEncoder])).getReader();
		const fragment = (await reader.read()).value!;
		const expectedPayload = new TextEncoder().encode(value);

		expect(fragment.buffer.byteLength).toBe(expectedBufferByteLength);
		expect(fragment.subarray(4, -1)).toStrictEqual(expectedPayload);
		expect(fragment[fragment.length - 1]).toBe(0);
		expect((await reader.read()).done).toBe(true);
	});

	it("prefixes a string fragment with the string identifier", async() => {
		const reader = encodeToReadableStream("Hello", createEncoderSets([stringEncoder])).getReader();

		expect((await reader.read()).value).toStrictEqual(new Uint8Array([
			10,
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

	it("marks every fragment and resumes in a new shared buffer", async() => {
		const reader = encodeToReadableStream("A".repeat(65_536), createEncoderSets([stringEncoder])).getReader();

		const firstFragment = (await reader.read()).value!;
		expect(firstFragment.length).toBe(65_535);
		expect(firstFragment.subarray(0, 4)).toStrictEqual(new Uint8Array([10, 10, 255, 251]));
		for (const byte of firstFragment.subarray(4)) {
			expect(byte).toBe(65);
		}
		const lastFragment = (await reader.read()).value!;
		expect(lastFragment.buffer.byteLength).toBe(65_536);
		expect(lastFragment).toStrictEqual(new Uint8Array([
			10,
			0,
			5,
			65,
			65,
			65,
			65,
			65,
			0,
		]));
		expect((await reader.read()).done).toBe(true);
	});
});

import { createDecoderSets, createEncoderSets, decode, encode, objectDecoder, objectEncoder, stringDecoder, stringEncoder } from "@scripts";

const encoders = createEncoderSets([stringEncoder, objectEncoder]);
const decoders = createDecoderSets([stringDecoder, objectDecoder]);

describe("encode", () => {
	it.each([
		"",
		{},
		{
			empty: "",
			nested: { value: "🌍" },
		},
		{
			prefix: "A".repeat(65_520),
			next: "🌍",
		},
		{
			prefix: "A".repeat(65_521),
			next: "🌍",
		},
		{
			prefix: "A".repeat(65_522),
			next: "🌍",
		},
		{
			prefix: "A".repeat(65_523),
			next: "🌍",
		},
		"🌍".repeat(65_536),
		Object.fromEntries(Array.from({ length: 10_000 }, (__, index) => [`key_${index}`, `value_${index}`])),
	])("preserves values across shared buffer boundaries: %#", async(value) => {
		const result = await decode(encode(value, encoders), decoders);

		expect(result).toStrictEqual(value);
	});

	it("groups an object's keys and values into a single output buffer", async() => {
		const value = {
			first: "Hello",
			second: "é",
			third: { empty: "" },
		};
		const reader = encode(value, encoders).getReader();
		const first = await reader.read();

		expect(first.value!.buffer.byteLength).toBe(65_536);
		expect(first.value!.length).toBeLessThan(100);
		expect((await reader.read()).done).toBe(true);
	});

	it("emits at most 64 KiB per buffer without empty buffers", async() => {
		const reader = encode("🌍".repeat(65_536), encoders).getReader();
		let count = 0;
		for (;;) {
			const result = await reader.read();
			if (result.done) {
				break;
			}
			expect(result.value.byteLength).toBeGreaterThan(0);
			expect(result.value.byteLength).toBeLessThanOrEqual(65_536);
			count += 1;
		}
		expect(count).toBeGreaterThan(1);
	});

	it("closes without output for an unsupported value", async() => {
		const reader = encode(42, encoders).getReader();

		expect((await reader.read()).done).toBe(true);
	});

	it("cancels a partially encoded value", async() => {
		const reader = encode("A".repeat(1_048_576), encoders).getReader();
		await reader.read();
		await reader.cancel();

		expect((await reader.read()).done).toBe(true);
	});
});

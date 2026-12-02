import { createDecoderSets, createEncoderSets, decodeFromReadableStream, encodeToReadableStream, numberDecoder, numberEncoder, objectDecoder, objectEncoder, stringCacheDecoder, stringDecoder, stringEncoder } from "@scripts";

const encoders = createEncoderSets([stringEncoder, objectEncoder]);
const decoders = createDecoderSets([stringDecoder, objectDecoder, stringCacheDecoder]);

describe("encodeToReadableStream", () => {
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
		const result = await decodeFromReadableStream(encodeToReadableStream(value, encoders), decoders);

		expect(result).toStrictEqual(value);
	});

	it.each([
		65_497,
		65_498,
		65_499,
		65_500,
		65_501,
		65_502,
		65_503,
		65_504,
		65_505,
		65_506,
		65_507,
		65_508,
		65_509,
		65_510,
		65_511,
		65_512,
		65_513,
		65_514,
		65_515,
		65_516,
		65_517,
		65_518,
		65_519,
		65_520,
	])("preserves numbers after %i string bytes across shared buffers", async(length) => {
		const value = {
			last: 0.1,
			integer: Number.MIN_SAFE_INTEGER,
			nested: {
				positive: 42,
				negative: -0.5,
				zero: -0,
			},
			prefix: "A".repeat(length),
		};
		const numberEncoders = createEncoderSets([stringEncoder, objectEncoder, numberEncoder]);
		const numberDecoders = createDecoderSets([stringDecoder, objectDecoder, stringCacheDecoder, numberDecoder]);
		const result = await decodeFromReadableStream(encodeToReadableStream(value, numberEncoders), numberDecoders);

		expect(result).toStrictEqual(value);
	});

	it("groups an object's keys and values into a single output buffer", async() => {
		const value = {
			first: "Hello",
			second: "é",
			third: { empty: "" },
		};
		const reader = encodeToReadableStream(value, encoders).getReader();
		const first = await reader.read();

		expect(first.value!.buffer.byteLength).toBe(65_536);
		expect(first.value!.length).toBeLessThan(100);
		expect((await reader.read()).done).toBe(true);
	});

	it("emits at most 64 KiB per buffer without empty buffers", async() => {
		const reader = encodeToReadableStream("🌍".repeat(65_536), encoders).getReader();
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
		const reader = encodeToReadableStream(42, encoders).getReader();

		expect((await reader.read()).done).toBe(true);
	});

	it("cancels a partially encoded value", async() => {
		const reader = encodeToReadableStream("A".repeat(1_048_576), encoders).getReader();
		await reader.read();
		await reader.cancel();

		expect((await reader.read()).done).toBe(true);
	});
});

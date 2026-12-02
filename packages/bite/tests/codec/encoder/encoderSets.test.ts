import { createDecoderSets, createEncoderSets, createEncodeSyncStream, decodeFromBuffer, decodeFromIterable, decodeFromReadableStream, encodeToBuffer, encodeToIterable, encodeToReadableStream, numberDecoder, numberEncoder, objectDecoder, objectEncoder, stringCacheDecoder, stringDecoder, stringEncoder, type EncoderSets } from "@scripts";

const decoders = createDecoderSets([objectDecoder, stringDecoder, stringCacheDecoder, numberDecoder]);

function *encodeSyncChunks(value: unknown, encoders: EncoderSets) {
	const stream = createEncodeSyncStream(value, encoders);
	let chunk = stream.pull();

	while (chunk !== undefined) {
		yield chunk;
		chunk = stream.pull();
	}
}

describe.each([
	{
		name: "buffer",
		roundTrip(value: unknown, encoders: EncoderSets) {
			return decodeFromBuffer(encodeToBuffer(value, encoders), decoders);
		},
	},
	{
		name: "iterable",
		roundTrip(value: unknown, encoders: EncoderSets) {
			return decodeFromIterable(encodeToIterable(value, encoders), decoders);
		},
	},
	{
		name: "readable stream",
		roundTrip(value: unknown, encoders: EncoderSets) {
			return decodeFromReadableStream(encodeToReadableStream(value, encoders), decoders);
		},
	},
	{
		name: "sync stream",
		roundTrip(value: unknown, encoders: EncoderSets) {
			return decodeFromIterable(encodeSyncChunks(value, encoders), decoders);
		},
	},
])("encoder string cache with $name", ({ roundTrip }) => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it.each([
		{
			name: "below the cache threshold",
			value: "a".repeat(255),
			expectedCacheOffset: 1,
		},
		{
			name: "at the cache threshold",
			value: "a".repeat(256),
			expectedCacheOffset: 0,
		},
		{
			name: "above the cache threshold with UTF-8 content",
			value: "é".repeat(257),
			expectedCacheOffset: 0,
		},
	])("preserves strings $name with their type identifier", async({ value, expectedCacheOffset }) => {
		const encoders = createEncoderSets([stringEncoder]);
		const start = vi.spyOn(stringEncoder, "start");

		const result = await roundTrip(value, encoders);
		const [
			, , , , ,
			stringCache,
		] = start.mock.calls[0]!;

		expect(result).toBe(value);
		expect(stringCache.offset).toBe(expectedCacheOffset);
	});

	it("starts with ten available slots and keeps an empty stack cursor at zero", async() => {
		const encoders = createEncoderSets([]);
		const start = vi.spyOn(encoders, "findAndStart");

		const result = await roundTrip("unsupported", encoders);
		const [
			, , ,
			operationsStack,
		] = start.mock.calls[0]!;

		expect(result).toBeUndefined();
		expect(operationsStack.value).toHaveLength(10);
		expect(operationsStack.cursor).toBe(0);
	});

	it("grows beyond ten nested operations and preserves their execution order", async() => {
		let value: Record<string, unknown> = {
			count: 42,
			label: "cached",
			repeated: "cached",
			empty: "",
		};
		for (let depth = 0; depth < 25; depth++) {
			value = { child: value };
		}
		const encoders = createEncoderSets([objectEncoder, stringEncoder, numberEncoder]);
		const encoderStart = vi.spyOn(objectEncoder, "start");
		const decoderStart = vi.spyOn(objectDecoder, "start");

		const result = await roundTrip(value, encoders);
		const [
			, , , ,
			encodeStack,
		] = encoderStart.mock.calls[0]!;
		const [
			, , ,
			decodeStack,
		] = decoderStart.mock.calls[0]!;

		expect(result).toStrictEqual(value);
		expect(encodeStack.cursor).toBe(0);
		expect(decodeStack.cursor).toBe(0);
		expect(encodeStack.value.length).toBeGreaterThan(10);
		expect(decodeStack.value.length).toBeGreaterThan(10);
		expect(encodeStack.value[0]).toBeDefined();
		expect(decodeStack.value[0]).toBeDefined();
	});

	it("preserves fragment headers and cached strings across output buffers", async() => {
		const value: Record<string, string> = {};
		for (let index = 0; index < 600; index++) {
			value[`entry_${index}`] = `${index}_${"é".repeat(100)}`;
		}
		const encoders = createEncoderSets([objectEncoder, stringEncoder]);

		const result = await roundTrip(value, encoders);

		expect(result).toStrictEqual(value);
	});

	it.each([
		{
			name: "cache index zero",
			value: { first: "first" },
			expectedOffset: 1,
			expectedFirstCacheIndex: 0,
		},
		{
			name: "strings matching prototype properties",
			value: {
				first: "__proto__",
				second: "__proto__",
				third: "constructor",
				fourth: "toString",
			},
			expectedOffset: 7,
			expectedFirstCacheIndex: 6,
		},
	])("preserves $name and allocates cache indices only once", async({ value, expectedOffset, expectedFirstCacheIndex }) => {
		const encoders = createEncoderSets([objectEncoder, stringEncoder]);
		const start = vi.spyOn(stringEncoder, "start");

		const result = await roundTrip(value, encoders);
		const [
			, , , , ,
			stringCache,
		] = start.mock.calls[0]!;

		expect(result).toStrictEqual(value);
		expect(Object.getPrototypeOf(stringCache.store)).toBeNull();
		expect(stringCache.offset).toBe(expectedOffset);
		expect(stringCache.store.first).toBe(expectedFirstCacheIndex);

		await roundTrip(value, encoders);

		expect(start.mock.lastCall?.[5]).not.toBe(stringCache);
	});
});

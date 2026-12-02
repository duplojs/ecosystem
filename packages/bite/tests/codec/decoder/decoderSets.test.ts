import { createDecoderOperationsStore, createDecoderSets, createDecodeSyncStream, decodeFromBuffer, decodeFromIterable, decodeFromReadableStream, numberDecoder, NumberDecodeOperation, objectDecoder, stringCacheByte, stringCacheDecoder, StringCacheDecodeOperation, stringDecoder, type DecoderSets, type DecodeOperationsStack, type DecodeStringCache } from "@scripts";

const bytes = new Uint8Array([
	11,
	10,
	10,
	0,
	2,
	107,
	101,
	0,
	12,
	0,
	0,
	0,
	0,
	0,
	0,
	240,
	63,
	0,
]);

function *chunks() {
	for (const byte of bytes) {
		yield new Uint8Array([byte]);
	}
}

describe("createDecoderSets", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("starts the string cache operation using its byte identifier without resolving a value", () => {
		const decoderSets = createDecoderSets([stringCacheDecoder]);
		const operationsStore = createDecoderOperationsStore();
		const operationsStack: DecodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};
		const stringCache: DecodeStringCache = [];
		const currentBuffer = {
			value: new Uint8Array([stringCacheByte, 0, 0]),
			offset: 0,
		};
		const lastProcessedValue = { value: "previous" };
		const start = vi.spyOn(stringCacheDecoder, "start");

		decoderSets.findAndStart(
			currentBuffer,
			lastProcessedValue,
			operationsStore,
			operationsStack,
			stringCache,
		);

		expect(start).toHaveBeenCalledWith(
			currentBuffer,
			lastProcessedValue,
			expect.any(StringCacheDecodeOperation),
			operationsStack,
			stringCache,
			decoderSets,
			operationsStore,
		);
		expect(operationsStack.cursor).toBe(1);
		expect(operationsStack.value).toHaveLength(10);
		expect(operationsStack.value[0]?.isBeingUsed).toBe(true);
		expect(currentBuffer.offset).toBe(1);
		expect(lastProcessedValue.value).toBe("previous");
		expect(stringCache.length).toBe(0);
	});

	it.each([
		{
			name: "buffer",
			decode: (sets: DecoderSets) => decodeFromBuffer(bytes, sets),
		},
		{
			name: "iterable",
			decode: (sets: DecoderSets) => decodeFromIterable(chunks(), sets),
		},
		{
			name: "readable stream",
			decode: (sets: DecoderSets) => decodeFromReadableStream(new ReadableStream({
				type: "bytes",
				start(controller) {
					for (const chunk of chunks()) {
						controller.enqueue(chunk);
					}
					controller.close();
				},
			}), sets),
		},
		{
			name: "sync stream",
			decode(sets: DecoderSets) {
				const stream = createDecodeSyncStream(sets);
				for (const chunk of chunks()) {
					stream.push(chunk);
				}
				return stream.finish();
			},
		},
	])("shares a fresh store through nested $name decoding and successive chunks", async({ decode }) => {
		const decoderSets = createDecoderSets([objectDecoder, stringDecoder, numberDecoder]);
		const objectStart = vi.spyOn(objectDecoder, "start");
		const numberStart = vi.spyOn(numberDecoder, "start");
		const numberExec = vi.spyOn(NumberDecodeOperation.prototype, "exec");

		const result = await decode(decoderSets);
		const [
			, , , ,
			stringCache,
		] = objectStart.mock.calls[0]!;

		expect(result).toStrictEqual({ ke: 1 });
		expect(Array.isArray(stringCache)).toBe(true);
		expect(stringCache.length).toBe(1);
		expect(stringCache[0]).toBe("ke");
		expect(numberStart.mock.calls[0]![4]).toBe(stringCache);
		for (const call of numberExec.mock.calls) {
			expect(call[3]).toBe(stringCache);
		}

		await decode(decoderSets);

		expect(objectStart.mock.calls[1]![4]).not.toBe(stringCache);
	});
});

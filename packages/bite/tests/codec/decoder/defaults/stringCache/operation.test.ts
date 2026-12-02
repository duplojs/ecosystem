import { createDecoderOperationsStore, createDecoderSets, createEncoderOperationsStore, createEncoderSets, StringCacheDecodeOperation, stringCacheByte, stringCacheChunkByteLength, maximumStringCacheIndex, stringEncoder, type DecodeOperationsStack, type DecodeStringCache, type EncodeOperationsStack, type EncodeStringCache } from "@scripts";

describe("two-byte string cache indices", () => {
	it("preserves a zero first byte while waiting through empty chunks", () => {
		const operation = new StringCacheDecodeOperation();
		const stringCache: DecodeStringCache = ["cached"];
		const stack: DecodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};
		const lastProcessedValue: { value: unknown } = { value: "previous" };
		const decoders = createDecoderSets([]);
		const operationsStore = createDecoderOperationsStore();
		const buffer = {
			value: new Uint8Array(0),
			offset: 0,
		};

		operation.init();
		operation.exec(
			buffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			operationsStore,
		);

		expect(buffer.offset).toBe(0);
		expect(lastProcessedValue.value).toBe("previous");
		expect(stack.value[--stack.cursor]).toBe(operation);

		buffer.value = new Uint8Array([0]);
		operation.exec(
			buffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			operationsStore,
		);

		expect(operation.firstByte).toBe(0);
		expect(stack.value[--stack.cursor]).toBe(operation);

		operation.exec(
			buffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			operationsStore,
		);

		expect(operation.firstByte).toBe(0);
		expect(buffer.offset).toBe(1);
		expect(stack.value[--stack.cursor]).toBe(operation);

		buffer.value = new Uint8Array([0]);
		buffer.offset = 0;
		operation.exec(
			buffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			operationsStore,
		);

		expect(lastProcessedValue.value).toBe("cached");
		expect(operation.firstByte).toBeUndefined();
		expect(operation.isBeingUsed).toBe(false);
		expect(stack.cursor).toBe(0);
	});

	it.each([
		{
			cacheIndex: 0,
			high: 0,
			low: 0,
		},
		{
			cacheIndex: 255,
			high: 0,
			low: 255,
		},
		{
			cacheIndex: 256,
			high: 1,
			low: 0,
		},
		{
			cacheIndex: 4_660,
			high: 18,
			low: 52,
		},
		{
			cacheIndex: 65_535,
			high: 255,
			low: 255,
		},
	])("encodes cache index $cacheIndex with exactly two bytes in big-endian order", ({ cacheIndex, high, low }) => {
		const encoders = createEncoderSets([stringEncoder]);
		const store: EncodeStringCache = {
			store: Object.create(null),
			offset: cacheIndex + 1,
		};
		store.store.cached = cacheIndex;
		const buffer = {
			value: new Uint8Array([
				170,
				0,
				0,
				0,
				187,
			]),
			offset: 1,
		};
		const stack: EncodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};

		encoders.findAndStart(
			"cached",
			buffer,
			createEncoderOperationsStore(),
			stack,
			store,
		);

		expect(stringCacheChunkByteLength).toBe(2);
		expect(buffer.value).toStrictEqual(new Uint8Array([
			170,
			stringCacheByte,
			high,
			low,
			187,
		]));
		expect(buffer.offset).toBe(4);
		expect(stack.cursor).toBe(0);
	});

	it.each([
		{
			cacheIndex: 0,
			high: 0,
			low: 0,
		},
		{
			cacheIndex: 4_660,
			high: 18,
			low: 52,
		},
		{
			cacheIndex: 65_535,
			high: 255,
			low: 255,
		},
	])("decodes cache index $cacheIndex without consuming trailing bytes", ({ cacheIndex, high, low }) => {
		const operation = new StringCacheDecodeOperation();
		const stringCache: DecodeStringCache = [];
		stringCache[cacheIndex] = "cached";
		const buffer = {
			value: new Uint8Array([high, low, 187]),
			offset: 0,
		};
		const lastProcessedValue: { value: unknown } = { value: undefined };
		const stack: DecodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};

		operation.init();
		operation.exec(
			buffer,
			lastProcessedValue,
			stack,
			stringCache,
			createDecoderSets([]),
			createDecoderOperationsStore(),
		);

		expect(lastProcessedValue.value).toBe("cached");
		expect(buffer.offset).toBe(2);
		expect(operation.firstByte).toBeUndefined();
		expect(operation.isBeingUsed).toBe(false);
		expect(stack.cursor).toBe(0);
	});

	it("waits for the second byte and can be reused after completion", () => {
		const operation = new StringCacheDecodeOperation();
		const stringCache: DecodeStringCache = [];
		stringCache[256] = "first";
		stringCache[0] = "second";
		const decoders = createDecoderSets([]);
		const operationsStore = createDecoderOperationsStore();
		const stack: DecodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};
		const lastProcessedValue: { value: unknown } = { value: "previous" };
		const buffer = {
			value: new Uint8Array([1]),
			offset: 0,
		};

		operation.init();
		operation.exec(
			buffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			operationsStore,
		);

		expect(lastProcessedValue.value).toBe("previous");
		expect(operation.isBeingUsed).toBe(true);
		expect(operation.firstByte).toBe(1);
		expect(stack.value[--stack.cursor]).toBe(operation);

		buffer.value = new Uint8Array([0, 187]);
		buffer.offset = 0;
		operation.exec(
			buffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			operationsStore,
		);

		expect(lastProcessedValue.value).toBe("first");
		expect(buffer.offset).toBe(1);
		expect(operation.firstByte).toBeUndefined();
		expect(operation.isBeingUsed).toBe(false);

		operation.init();
		buffer.value = new Uint8Array([0, 0]);
		buffer.offset = 0;
		operation.exec(
			buffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			operationsStore,
		);

		expect(lastProcessedValue.value).toBe("second");
		expect(stack.cursor).toBe(0);
	});

	it("retransmits an unrepresentable cache index as a literal instead of wrapping to zero", () => {
		const encoders = createEncoderSets([stringEncoder]);
		const store: EncodeStringCache = {
			store: Object.create(null),
			offset: maximumStringCacheIndex + 2,
		};
		store.store.cached = maximumStringCacheIndex + 1;
		const buffer = {
			value: new Uint8Array(32),
			offset: 0,
		};
		const stack: EncodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};
		const operationsStore = createEncoderOperationsStore();

		encoders.findAndStart(
			"cached",
			buffer,
			operationsStore,
			stack,
			store,
		);
		while (stack.cursor > 0) {
			stack.value[--stack.cursor]!.exec(
				buffer,
				stack,
				store,
				encoders,
				operationsStore,
			);
		}

		expect(buffer.value[0]).toBe(10);
		expect(store.offset).toBe(maximumStringCacheIndex + 3);
	});
});

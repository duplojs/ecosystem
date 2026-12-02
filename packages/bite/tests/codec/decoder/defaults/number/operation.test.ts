import { createDecoderOperationsStore, createDecoderSets, popOperation, decodeFromReadableStream, NumberDecodeOperation, numberDecoder, type DecodeOperationsStack } from "@scripts";

describe("NumberDecodeOperation", () => {
	it.each([
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
	])("decodes a number split after byte %i", async(split) => {
		const bytes = new Uint8Array([
			12,
			154,
			153,
			153,
			153,
			153,
			153,
			185,
			63,
		]);
		const stream = new ReadableStream({
			type: "bytes",
			start(controller) {
				controller.enqueue(bytes.slice(0, split));
				controller.enqueue(bytes.slice(split));
				controller.close();
			},
		});

		const result = await decodeFromReadableStream(stream, createDecoderSets([numberDecoder]));

		expect(result).toBe(0.1);
	});

	it("requeues an incomplete number and resets its offset before reuse", () => {
		const operation = new NumberDecodeOperation();
		const stack: DecodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};
		const decoders = createDecoderSets([]);
		const store = createDecoderOperationsStore();
		const stringCache: string[] = [];
		const currentBuffer = {
			value: new Uint8Array(4),
			offset: 0,
		};
		const lastProcessedValue: { value: unknown } = { value: "previous" };

		operation.init();
		operation.exec(
			currentBuffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			store,
		);

		expect(lastProcessedValue.value).toBe("previous");
		expect(operation.isBeingUsed).toBe(true);
		expect(operation.offset).toBe(4);
		expect(currentBuffer.offset).toBe(4);
		expect(popOperation(stack)).toBe(operation);

		currentBuffer.value = new Uint8Array([0, 0, 240, 63]);
		currentBuffer.offset = 0;
		operation.exec(
			currentBuffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			store,
		);

		expect(lastProcessedValue.value).toBe(1);
		expect(operation.isBeingUsed).toBe(false);
		expect(operation.offset).toBe(0);
		expect(stack.cursor).toBe(0);

		operation.init();
		currentBuffer.value = new Uint8Array([
			0,
			0,
			0,
			0,
			0,
			0,
			224,
			191,
		]);
		currentBuffer.offset = 0;
		operation.exec(
			currentBuffer,
			lastProcessedValue,
			stack,
			stringCache,
			decoders,
			store,
		);

		expect(lastProcessedValue.value).toBe(-0.5);
		expect(operation.offset).toBe(0);
		expect(operation.isBeingUsed).toBe(false);
	});
});

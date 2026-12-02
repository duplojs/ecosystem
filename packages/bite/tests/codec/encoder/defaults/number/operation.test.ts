import { bufferByteLength, createEncoderSets, NumberEncodeOperation, type EncodeOperationsStack } from "@scripts";

describe("NumberEncodeOperation", () => {
	it("reuses its view within a buffer and refreshes it for a new buffer", () => {
		const operation = new NumberEncodeOperation();
		const currentBuffer = {
			value: new Uint8Array(bufferByteLength),
			offset: 3,
		};
		const stack: EncodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};
		const encoders = createEncoderSets([]);
		const store = encoders.createOperationStore();

		operation.init(1);
		expect(operation.isBeingUsed).toBe(true);
		operation.exec(currentBuffer, stack, encoders, store);

		operation.init(-0.5);
		operation.exec(currentBuffer, stack, encoders, store);

		expect(currentBuffer.offset).toBe(19);
		expect(currentBuffer.value.subarray(0, 3)).toStrictEqual(new Uint8Array(3));
		expect(currentBuffer.value.subarray(3, 19)).toStrictEqual(new Uint8Array([
			0,
			0,
			0,
			0,
			0,
			0,
			240,
			63,
			0,
			0,
			0,
			0,
			0,
			0,
			224,
			191,
		]));

		currentBuffer.value = new Uint8Array(bufferByteLength);
		currentBuffer.offset = bufferByteLength - 8;
		operation.init(1);
		operation.exec(currentBuffer, stack, encoders, store);

		expect(currentBuffer.offset).toBe(bufferByteLength);
		expect(currentBuffer.value.subarray(-8)).toStrictEqual(new Uint8Array([
			0,
			0,
			0,
			0,
			0,
			0,
			240,
			63,
		]));
		expect(operation.isBeingUsed).toBe(false);
		expect(stack.cursor).toBe(0);
	});
});

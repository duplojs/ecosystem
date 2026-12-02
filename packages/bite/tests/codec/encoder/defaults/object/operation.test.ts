import { createEncoderOperationsStore, createEncoderSets, endByte, ObjectEncodeOperation, type EncodeOperationsStack, type EncodeStringCache } from "@scripts";

describe("ObjectEncodeOperation", () => {
	it("writes the end marker when no keys remain", () => {
		const operation = new ObjectEncodeOperation();
		const currentBuffer = {
			value: new Uint8Array(65_536),
			offset: 0,
		};
		const stack: EncodeOperationsStack = {
			value: new Array(10),
			cursor: 0,
		};
		const encoders = createEncoderSets([]);
		const stringCache: EncodeStringCache = {
			store: Object.create(null),
			offset: 0,
		};
		operation.init({}, []);

		operation.exec(
			currentBuffer,
			stack,
			stringCache,
			encoders,
			createEncoderOperationsStore(),
		);

		expect(currentBuffer.offset).toBe(1);
		expect(currentBuffer.value[0]).toBe(endByte);
		expect(operation.isBeingUsed).toBe(false);
		expect(stack.cursor).toBe(0);
	});
});

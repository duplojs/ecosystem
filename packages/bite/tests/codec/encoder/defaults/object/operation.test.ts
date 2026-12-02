import { createEncoderSets, ObjectEncodeOperation, type EncodeOperationsStack } from "@scripts";

describe("ObjectEncodeOperation", () => {
	it("skips an absent key in a sparse key list", () => {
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
		operation.init({}, new Array<string>(1));

		operation.exec(currentBuffer, stack, encoders, encoders.createOperationStore());

		expect(currentBuffer.offset).toBe(0);
		expect(stack.cursor).toBe(0);
	});
});

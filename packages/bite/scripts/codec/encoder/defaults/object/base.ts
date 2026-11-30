import { endByte, endByteLength } from "@scripts/constants";
import { createEncoder } from "@scripts/codec/encoder/base";
import { ObjectEncodeOperation } from "./operation";

export const objectEncoder = createEncoder({
	byteIdentifier: 11,
	valueConstructor: Object,
	operationConstructor: ObjectEncodeOperation,
	start(
		value: object,
		controller,
		byteIdentifier,
		operation,
		operationsStack,
	) {
		const identifier = new Uint8Array(1);
		identifier[0] = byteIdentifier;
		controller.enqueue(identifier);

		const keys = Object.keys(value);

		if (keys.length === 0) {
			const endBuffer = new Uint8Array(endByteLength);
			endBuffer[0] = endByte;
			controller.enqueue(endBuffer);
		} else {
			operation.init(
				value,
				keys,
			);
			operationsStack.push(operation);
		}
	},
});

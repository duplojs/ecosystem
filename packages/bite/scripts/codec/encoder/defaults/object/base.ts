import { endByte } from "@scripts/constants";
import { createEncoder } from "@scripts/codec/encoder/base";
import { ObjectEncodeOperation } from "./operation";

export const objectEncoder = createEncoder({
	byteIdentifier: 11,
	valueConstructor: Object,
	operationConstructor: ObjectEncodeOperation,
	start(
		value: object,
		currentBuffer,
		byteIdentifier,
		operation,
		operationsStack,
	) {
		currentBuffer.value[currentBuffer.offset++] = byteIdentifier;

		const keys = Object.keys(value);

		if (keys.length === 0) {
			currentBuffer.value[currentBuffer.offset++] = endByte;
		} else {
			operation.init(
				value,
				keys,
			);
			operationsStack.push(operation);
		}
	},
});

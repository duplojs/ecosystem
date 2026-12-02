import { createEncoder } from "@scripts/codec/encoder/base";
import { NumberEncodeOperation } from "./operation";

export const numberEncoder = createEncoder({
	byteIdentifier: 12,
	valueConstructor: Number,
	operationConstructor: NumberEncodeOperation,
	start(
		value: number,
		currentBuffer,
		byteIdentifier,
		operation,
		operationsStack,
	) {
		currentBuffer.value[currentBuffer.offset++] = byteIdentifier;

		operation.init(value);
		operationsStack.push(operation);
	},
});

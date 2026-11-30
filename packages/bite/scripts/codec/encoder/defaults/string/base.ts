import { endByte } from "@scripts/constants";
import { createEncoder } from "@scripts/codec/encoder/base";
import { StringEncodeOperation } from "./operation";
import { stringByteIdentifier } from "@scripts/codec/stringConstants";

export const stringEncoder = createEncoder({
	byteIdentifier: stringByteIdentifier,
	valueConstructor: String,
	operationConstructor: StringEncodeOperation,
	start(
		value: string,
		currentBuffer,
		byteIdentifier,
		operation,
		operationsStack,
	) {
		currentBuffer.value[currentBuffer.offset++] = byteIdentifier;

		if (value === "") {
			currentBuffer.value[currentBuffer.offset++] = endByte;
		} else {
			operation.init(value);
			operationsStack.push(operation);
		}
	},
});

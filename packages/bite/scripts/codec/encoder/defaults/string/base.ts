import { endByte, endByteLength } from "@scripts/constants";
import { createEncoder } from "@scripts/codec/encoder/base";
import { StringEncodeOperation } from "./operation";
import { stringByteIdentifier } from "@scripts/codec/stringConstants";

export const stringEncoder = createEncoder({
	byteIdentifier: stringByteIdentifier,
	valueConstructor: String,
	operationConstructor: StringEncodeOperation,
	start(
		value: string,
		controller,
		byteIdentifier,
		operation,
		operationsStack,
	) {
		const identifier = new Uint8Array(1);
		identifier[0] = byteIdentifier;
		controller.enqueue(identifier);

		if (value === "") {
			const endBuffer = new Uint8Array(endByteLength);
			endBuffer[0] = endByte;
			controller.enqueue(endBuffer);
		} else {
			operation.init(value);
			operationsStack.push(operation);
		}
	},
});

import { writeByte } from "../../buffer";
import { pushOperation } from "../../../operationsStack";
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
		writeByte(currentBuffer, byteIdentifier);

		operation.init(value);
		pushOperation(operationsStack, operation);
	},
});

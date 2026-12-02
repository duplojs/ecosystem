import { writeByte } from "../../buffer";
import { pushOperation } from "../../../operationsStack";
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
		writeByte(currentBuffer, byteIdentifier);

		const keys = Object.keys(value);

		if (keys.length === 0) {
			writeByte(currentBuffer, endByte);
		} else {
			operation.init(
				value,
				keys,
			);
			pushOperation(operationsStack, operation);
		}
	},
});

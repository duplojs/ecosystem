import { pushOperation } from "../../../operationsStack";
import { createDecoder } from "@scripts/codec/decoder/base";
import { NumberDecodeOperation } from "./operation";

export const numberDecoder = createDecoder({
	byteIdentifier: 12,
	operationConstructor: NumberDecodeOperation,
	start(
		currentBuffer,
		lastProcessedValue,
		operation,
		operationsStack,
		stringCache,
		decoderSets,
	) {
		operation.init();
		pushOperation(operationsStack, operation);
	},
});

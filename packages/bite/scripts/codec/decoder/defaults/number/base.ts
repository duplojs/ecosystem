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
		decoderSets,
	) {
		operation.init();
		operationsStack.push(operation);
	},
});

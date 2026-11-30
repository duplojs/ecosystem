import { endByte } from "@scripts/constants";
import { createDecoder } from "@scripts/codec/decoder/base";
import { StringDecodeOperation } from "./operation";
import { stringByteIdentifier } from "@scripts/codec/stringConstants";

export const stringDecoder = createDecoder({
	byteIdentifier: stringByteIdentifier,
	operationConstructor: StringDecodeOperation,
	start(
		currentBuffer,
		lastProcessedValue,
		operation,
		operationsStack,
		decoderSets,
	) {
		lastProcessedValue.value = "";
		if (currentBuffer.value[currentBuffer.offset] === endByte) {
			currentBuffer.offset += 1;
		} else {
			operation.init();
			operationsStack.push(operation);
		}
	},
});

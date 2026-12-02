import { pushOperation } from "../../../operationsStack";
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
		stringCache,
		decoderSets,
	) {
		lastProcessedValue.value = "";
		if (currentBuffer.value[currentBuffer.offset] === endByte) {
			currentBuffer.offset += 1;
		} else {
			operation.init();
			if (currentBuffer.offset < currentBuffer.value.length) {
				operation.exec(
					currentBuffer,
					lastProcessedValue,
					operationsStack,
					stringCache,
					decoderSets,
				);
			} else {
				pushOperation(operationsStack, operation);
			}
		}
	},
});

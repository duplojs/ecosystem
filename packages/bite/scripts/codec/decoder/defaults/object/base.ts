import { endByte } from "@scripts/constants";
import { createDecoder } from "@scripts/codec/decoder/base";
import { ObjectDecodeOperation } from "./operation";

export const objectDecoder = createDecoder({
	byteIdentifier: 11,
	operationConstructor: ObjectDecodeOperation,
	start(
		currentBuffer,
		lastProcessedValue,
		operation,
		operationsStack,
		decoderSets,
	) {
		const currentValue = {};
		lastProcessedValue.value = currentValue;
		if (currentBuffer.value[currentBuffer.offset] === endByte) {
			currentBuffer.offset += 1;
		} else {
			operation.init(currentValue);
			operationsStack.push(operation);
		}
	},
});

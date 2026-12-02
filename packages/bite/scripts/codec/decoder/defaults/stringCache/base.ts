import { pushOperation } from "../../../operationsStack";
import { stringCacheByte } from "@scripts/constants";
import { createDecoder } from "@scripts/codec/decoder/base";
import { StringCacheDecodeOperation } from "./operation";

export const stringCacheDecoder = createDecoder({
	byteIdentifier: stringCacheByte,
	operationConstructor: StringCacheDecodeOperation,
	start(
		currentBuffer,
		lastProcessedValue,
		operation,
		operationsStack,
		stringCache,
		decoderSets,
		operationStore,
	) {
		operation.init();
		if (currentBuffer.offset < currentBuffer.value.length) {
			operation.exec(
				currentBuffer,
				lastProcessedValue,
				operationsStack,
				stringCache,
				decoderSets,
				operationStore,
			);
		} else {
			pushOperation(operationsStack, operation);
		}
	},
});

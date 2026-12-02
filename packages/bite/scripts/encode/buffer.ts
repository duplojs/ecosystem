import { popOperation, createEncoderOperationsStore, type EncodeStringCache, type EncoderSets, type CurrentEncodeBuffer, type EncodeOperationsStack } from "@scripts/codec";
import { bufferByteLength, minimumRemainingByteLength } from "@scripts/constants";

export function encodeToBuffer(
	value: unknown,
	encoderSets: EncoderSets,
): Uint8Array {
	const operationsStack: EncodeOperationsStack = {
		value: new Array(10),
		cursor: 0,
	};
	const operationsStore = createEncoderOperationsStore();
	const currentBuffer: CurrentEncodeBuffer = {
		value: new Uint8Array(bufferByteLength),
		offset: 0,
	};
	const stringCache: EncodeStringCache = {
		store: Object.create(null),
		offset: 0,
	};

	encoderSets.findAndStart(
		value,
		currentBuffer,
		operationsStore,
		operationsStack,
		stringCache,
	);

	while (operationsStack.cursor > 0) {
		if (
			currentBuffer.value.length - currentBuffer.offset
            < minimumRemainingByteLength
		) {
			const buffer = new Uint8Array(
				currentBuffer.value.length * 2,
			);

			buffer.set(currentBuffer.value);
			currentBuffer.value = buffer;
		}

		popOperation(operationsStack)!.exec(
			currentBuffer,
			operationsStack,
			stringCache,
			encoderSets,
			operationsStore,
		);
	}

	return currentBuffer.value.subarray(0, currentBuffer.offset);
}

import { createEncoderOperationsStore, type EncoderSets, type CurrentEncodeBuffer, type EncodeOperationsStack } from "@scripts/codec";
import { bufferByteLength, minimumRemainingByteLength } from "@scripts/constants";

export function encodeToBuffer(
	value: unknown,
	encoderSets: EncoderSets,
): Uint8Array {
	const operationsStack: EncodeOperationsStack = [];
	const operationsStore = createEncoderOperationsStore();
	const currentBuffer: CurrentEncodeBuffer = {
		value: new Uint8Array(bufferByteLength),
		offset: 0,
	};

	encoderSets.findAndStart(
		value,
		currentBuffer,
		operationsStore,
		operationsStack,
	);

	while (operationsStack.length > 0) {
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

		operationsStack.pop()!.exec(
			currentBuffer,
			operationsStack,
			encoderSets,
			operationsStore,
		);
	}

	return currentBuffer.value.subarray(0, currentBuffer.offset);
}

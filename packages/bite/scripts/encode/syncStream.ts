import { createEncoderOperationsStore, type CurrentEncodeBuffer, type EncodeOperationsStack, type EncoderSets } from "@scripts/codec";
import { bufferByteLength, bufferFlushOffset } from "@scripts/constants";

export interface EncodeStream {
	pull(): Uint8Array | undefined;
}

export function createEncodeSyncStream(
	value: unknown,
	encoderSets: EncoderSets,
): EncodeStream {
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

	return {
		pull() {
			while (currentBuffer.offset <= bufferFlushOffset) {
				const operation = operationsStack.pop();

				if (!operation) {
					break;
				}

				operation.exec(
					currentBuffer,
					operationsStack,
					encoderSets,
					operationsStore,
				);
			}

			if (currentBuffer.offset === 0) {
				return undefined;
			}

			const chunk = currentBuffer.value.subarray(
				0,
				currentBuffer.offset,
			);

			if (operationsStack.length > 0) {
				currentBuffer.value = new Uint8Array(bufferByteLength);
			}

			currentBuffer.offset = 0;

			return chunk;
		},
	};
}

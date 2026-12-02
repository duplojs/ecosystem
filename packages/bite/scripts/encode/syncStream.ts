import { popOperation, createEncoderOperationsStore, type EncodeStringCache, type CurrentEncodeBuffer, type EncodeOperationsStack, type EncoderSets } from "@scripts/codec";
import { bufferByteLength, bufferFlushOffset } from "@scripts/constants";

export interface EncodeStream {
	pull(): Uint8Array | undefined;
}

export function createEncodeSyncStream(
	value: unknown,
	encoderSets: EncoderSets,
): EncodeStream {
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

	return {
		pull() {
			while (currentBuffer.offset <= bufferFlushOffset && operationsStack.cursor > 0) {
				const operation = popOperation(operationsStack)!;

				operation.exec(
					currentBuffer,
					operationsStack,
					stringCache,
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

			if (operationsStack.cursor > 0) {
				currentBuffer.value = new Uint8Array(bufferByteLength);
			}

			currentBuffer.offset = 0;

			return chunk;
		},
	};
}

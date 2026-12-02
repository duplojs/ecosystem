import { createEncoderOperationsStore, type CurrentEncodeBuffer, type EncodeOperationsStack, type EncoderSets } from "@scripts/codec";
import { bufferByteLength, bufferFlushOffset } from "@scripts/constants";

export function encodeToIterable(
	value: unknown,
	encoderSets: EncoderSets,
): IterableIterator<Uint8Array> {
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
		[Symbol.iterator]() {
			return this;
		},
		next() {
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
				return {
					done: true,
					value: undefined,
				};
			}

			const chunk = currentBuffer.value.subarray(
				0,
				currentBuffer.offset,
			);

			if (operationsStack.length > 0) {
				currentBuffer.value = new Uint8Array(bufferByteLength);
			}

			currentBuffer.offset = 0;

			return {
				done: false,
				value: chunk,
			};
		},
	};
}

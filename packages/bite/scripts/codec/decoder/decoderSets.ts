import { type LastProcessedValue, type DecodeOperationsStack, type Decoder, type CurrentBuffer } from "./base";
import { createDecoderOperationsStore, type DecoderOperationsStore } from "./decoderOperationsStore";

export interface DecoderSets {
	findAndStart(
		currentBuffer: CurrentBuffer,
		lastProcessedValue: LastProcessedValue,
		operationsStore: DecoderOperationsStore,
		operationsStack: DecodeOperationsStack,
	): void;
	createOperationStore(): DecoderOperationsStore;
}

export function createDecoderSets(
	decoders: readonly Decoder[],
): DecoderSets {
	const decodersMap = new Map<number, Decoder>();

	for (const decoder of decoders) {
		decodersMap.set(decoder.byteIdentifier, decoder);
	}

	const decoderSets: DecoderSets = {
		findAndStart(
			currentBuffer,
			lastProcessedValue,
			operationsStore,
			operationsStack,
		) {
			const byteIdentifier = currentBuffer.value[currentBuffer.offset];
			if (!byteIdentifier) {
				return;
			}

			const decoder = decodersMap.get(byteIdentifier);
			if (!decoder) {
				return;
			}

			currentBuffer.offset += 1;

			decoder.start(
				currentBuffer,
				lastProcessedValue,
				operationsStore.get(decoder),
				operationsStack,
				decoderSets,
				operationsStore,
			);
		},
		createOperationStore: createDecoderOperationsStore,
	};

	return decoderSets;
}

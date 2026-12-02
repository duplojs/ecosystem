import { type LastProcessedValue, type DecodeOperationsStack, type Decoder, type CurrentDecodeBuffer, type DecodeStringCache } from "./base";
import { type DecoderOperationsStore } from "./decoderOperationsStore";

export interface DecoderSets {
	findAndStart(
		currentBuffer: CurrentDecodeBuffer,
		lastProcessedValue: LastProcessedValue,
		operationsStore: DecoderOperationsStore,
		operationsStack: DecodeOperationsStack,
		stringCache: DecodeStringCache,
	): void;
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
			stringCache,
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
				stringCache,
				decoderSets,
				operationsStore,
			);
		},
	};

	return decoderSets;
}

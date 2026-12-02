import { type CurrentEncodeBuffer, type Encoder, type EncoderValueConstructor, type EncodeOperationsStack, type EncodeStringCache } from "./base";
import { type EncoderOperationsStore } from "./encoderOperationsStore";

export interface EncoderSets {
	findAndStart(
		value: unknown,
		currentBuffer: CurrentEncodeBuffer,
		operationsStore: EncoderOperationsStore,
		operationsStack: EncodeOperationsStack,
		stringCache: EncodeStringCache,
	): void;
}

export function createEncoderSets(
	encoders: readonly Encoder[],
): EncoderSets {
	const encodersMap = new Map<EncoderValueConstructor, Encoder>();

	for (const encoder of encoders) {
		encodersMap.set(encoder.valueConstructor, encoder);
	}

	const encoderSets: EncoderSets = {
		findAndStart(
			value,
			currentBuffer,
			operationsStore,
			operationsStack,
			stringCache,
		) {
			const constructor = value === null || value === undefined
				? value
				: value.constructor;
			const encoder = encodersMap.get(constructor);

			if (!encoder) {
				return;
			}

			encoder.start(
				value as never,
				currentBuffer,
				encoder.byteIdentifier,
				operationsStore.get(encoder),
				operationsStack,
				stringCache,
				encoderSets,
				operationsStore,
			);
		},
	};

	return encoderSets;
}

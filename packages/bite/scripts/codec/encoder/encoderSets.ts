import { type Encoder, type EncoderValueConstructor, type EncodeOperationsStack } from "./base";
import { createEncoderOperationsStore, type EncoderOperationsStore } from "./encoderOperationsStore";

export interface EncoderSets {
	findAndStart(
		value: unknown,
		controller: ReadableByteStreamController,
		operationsStore: EncoderOperationsStore,
		operationsStack: EncodeOperationsStack,
	): void;
	createOperationStore(): EncoderOperationsStore;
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
			controller,
			operationsStore,
			operationsStack,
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
				controller,
				encoder.byteIdentifier,
				operationsStore.get(encoder),
				operationsStack,
				encoderSets,
				operationsStore,
			);
		},
		createOperationStore: createEncoderOperationsStore,
	};

	return encoderSets;
}

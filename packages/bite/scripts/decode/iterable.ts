import { createDecoderOperationsStore, type CurrentDecodeBuffer, type LastProcessedValue, type DecodeOperationsStack, type DecoderSets } from "@scripts/codec";

export function decodeFromIterable(
	iterable: Iterable<Uint8Array>,
	decoderSets: DecoderSets,
): unknown {
	const operationsStack: DecodeOperationsStack = [];
	const operationsStore = createDecoderOperationsStore();
	const iterator = iterable[Symbol.iterator]();

	let result = iterator.next();

	while (!result.done && result.value.length === 0) {
		result = iterator.next();
	}

	if (result.done) {
		return;
	}

	const lastProcessedValue: LastProcessedValue = { value: undefined };
	const currentBuffer: CurrentDecodeBuffer = {
		value: result.value,
		offset: 0,
	};

	decoderSets.findAndStart(
		currentBuffer,
		lastProcessedValue,
		operationsStore,
		operationsStack,
	);

	while (operationsStack.length > 0) {
		if (currentBuffer.offset === currentBuffer.value.length) {
			result = iterator.next();

			if (result.done) {
				break;
			}

			currentBuffer.value = result.value;
			currentBuffer.offset = 0;
			continue;
		}

		operationsStack.pop()!.exec(
			currentBuffer,
			lastProcessedValue,
			operationsStack,
			decoderSets,
			operationsStore,
		);
	}

	return lastProcessedValue.value;
}

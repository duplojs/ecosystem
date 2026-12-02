import { createDecoderOperationsStore, type DecoderSets, type CurrentDecodeBuffer, type DecodeOperationsStack, type LastProcessedValue } from "@scripts/codec";

export function decodeFromBuffer(
	buffer: Uint8Array,
	decoderSets: DecoderSets,
): unknown {
	if (buffer.length === 0) {
		return;
	}

	const operationsStack: DecodeOperationsStack = [];
	const operationsStore = createDecoderOperationsStore();
	const lastProcessedValue: LastProcessedValue = { value: undefined };
	const currentBuffer: CurrentDecodeBuffer = {
		value: buffer,
		offset: 0,
	};

	decoderSets.findAndStart(
		currentBuffer,
		lastProcessedValue,
		operationsStore,
		operationsStack,
	);

	while (
		operationsStack.length > 0
        && currentBuffer.offset < buffer.length
	) {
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

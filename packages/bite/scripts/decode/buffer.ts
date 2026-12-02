import { popOperation, type DecodeStringCache, createDecoderOperationsStore, type DecoderSets, type CurrentDecodeBuffer, type DecodeOperationsStack, type LastProcessedValue } from "@scripts/codec";

export function decodeFromBuffer(
	buffer: Uint8Array,
	decoderSets: DecoderSets,
): unknown {
	if (buffer.length === 0) {
		return;
	}

	const operationsStack: DecodeOperationsStack = {
		value: new Array(10),
		cursor: 0,
	};
	const operationsStore = createDecoderOperationsStore();
	const stringCache: DecodeStringCache = [];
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
		stringCache,
	);

	while (
		operationsStack.cursor > 0
        && currentBuffer.offset < buffer.length
	) {
		popOperation(operationsStack)!.exec(
			currentBuffer,
			lastProcessedValue,
			operationsStack,
			stringCache,
			decoderSets,
			operationsStore,
		);
	}

	return lastProcessedValue.value;
}

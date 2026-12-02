import { popOperation, type DecodeStringCache, type LastProcessedValue, type DecodeOperationsStack, type DecoderSets, type CurrentDecodeBuffer, createDecoderOperationsStore } from "@scripts/codec";

export async function decodeFromReadableStream(
	readableStream: ReadableStream,
	decoderSets: DecoderSets,
): Promise<unknown> {
	const operationsStack: DecodeOperationsStack = {
		value: new Array(10),
		cursor: 0,
	};
	const operationsStore = createDecoderOperationsStore();
	const stringCache: DecodeStringCache = [];
	const reader = readableStream.getReader();

	let result = await reader.read();

	if (!result.value) {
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
		stringCache,
	);

	while (result.value !== undefined) {
		if (currentBuffer.offset === currentBuffer.value.length) {
			result = await reader.read();
			if (result.value) {
				currentBuffer.value = result.value;
				currentBuffer.offset = 0;
			}
		} else {
			if (operationsStack.cursor === 0) {
				break;
			}
			popOperation(operationsStack)!.exec(
				currentBuffer,
				lastProcessedValue,
				operationsStack,
				stringCache,
				decoderSets,
				operationsStore,
			);
		}
	}

	return lastProcessedValue.value;
}

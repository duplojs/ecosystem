import { type LastProcessedValue, type DecodeOperationsStack, type DecoderSets, type CurrentDecodeBuffer, createDecoderOperationsStore } from "@scripts/codec";

export async function decodeFromReadableStream(
	readableStream: ReadableStream,
	decoderSets: DecoderSets,
): Promise<unknown> {
	const operationsStack: DecodeOperationsStack = [];
	const operationsStore = createDecoderOperationsStore();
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
	);

	while (result.value !== undefined) {
		if (currentBuffer.offset === currentBuffer.value.length) {
			result = await reader.read();
			if (result.value) {
				currentBuffer.value = result.value;
				currentBuffer.offset = 0;
			}
		} else {
			const operation = operationsStack.pop();

			if (!operation) {
				break;
			}
			operation.exec(
				currentBuffer,
				lastProcessedValue,
				operationsStack,
				decoderSets,
				operationsStore,
			);
		}
	}

	return lastProcessedValue.value;
}

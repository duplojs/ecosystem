import { type LastProcessedValue, type DecodeOperationsStack, type DecoderSets, type CurrentBuffer } from "@scripts/codec";

class _LastProcessedValue implements LastProcessedValue {
	public value: unknown = undefined;
}

class _CurrentBuffer implements CurrentBuffer {
	public offset = 0;

	public constructor(
		public value: Uint8Array,
	) {}
}

export async function decode(
	readableStream: ReadableStream,
	decoderSets: DecoderSets,
): Promise<unknown> {
	const operationsStack: DecodeOperationsStack = [];
	const operationsStore = decoderSets.createOperationStore();
	const reader = readableStream.getReader();

	let result = await reader.read();

	if (!result.value) {
		return;
	}

	const lastProcessedValue = new _LastProcessedValue();
	const currentBuffer: CurrentBuffer = new _CurrentBuffer(result.value);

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

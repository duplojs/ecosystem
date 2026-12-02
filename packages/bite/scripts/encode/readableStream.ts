import { popOperation, createEncoderOperationsStore, type EncodeStringCache, type CurrentEncodeBuffer, type EncodeOperationsStack, type EncoderSets } from "@scripts/codec";
import { bufferByteLength, bufferFlushOffset } from "@scripts/constants";

export function encodeToReadableStream(
	value: unknown,
	encoderSets: EncoderSets,
) {
	const operationsStack: EncodeOperationsStack = {
		value: new Array(10),
		cursor: 0,
	};
	const operationsStore = createEncoderOperationsStore();
	const currentBuffer: CurrentEncodeBuffer = {
		value: new Uint8Array(bufferByteLength),
		offset: 0,
	};
	const stringCache: EncodeStringCache = {
		store: Object.create(null),
		offset: 0,
	};

	return new ReadableStream(
		{
			type: "bytes",
			start() {
				encoderSets.findAndStart(
					value,
					currentBuffer,
					operationsStore,
					operationsStack,
					stringCache,
				);
			},
			pull(controller) {
				while (currentBuffer.offset <= bufferFlushOffset && operationsStack.cursor > 0) {
					const operation = popOperation(operationsStack)!;

					operation.exec(
						currentBuffer,
						operationsStack,
						stringCache,
						encoderSets,
						operationsStore,
					);
				}

				if (currentBuffer.offset > 0) {
					controller.enqueue(currentBuffer.value.subarray(0, currentBuffer.offset));
				}

				if (operationsStack.cursor === 0) {
					controller.close();
				} else {
					currentBuffer.value = new Uint8Array(bufferByteLength);
					currentBuffer.offset = 0;
				}
			},
			cancel() {
				operationsStack.cursor = 0;
			},
		},
		{ highWaterMark: bufferByteLength },
	);
}

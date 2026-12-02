import { createEncoderOperationsStore, type CurrentEncodeBuffer, type EncodeOperationsStack, type EncoderSets } from "@scripts/codec";
import { bufferByteLength, bufferFlushOffset } from "@scripts/constants";

export function encodeToReadableStream(
	value: unknown,
	encoderSets: EncoderSets,
) {
	const operationsStack: EncodeOperationsStack = [];
	const operationsStore = createEncoderOperationsStore();
	const currentBuffer: CurrentEncodeBuffer = {
		value: new Uint8Array(bufferByteLength),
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
				);
			},
			pull(controller) {
				while (currentBuffer.offset <= bufferFlushOffset) {
					const operation = operationsStack.pop();

					if (!operation) {
						break;
					}

					operation.exec(
						currentBuffer,
						operationsStack,
						encoderSets,
						operationsStore,
					);
				}

				if (currentBuffer.offset > 0) {
					controller.enqueue(currentBuffer.value.subarray(0, currentBuffer.offset));
				}

				if (operationsStack.length === 0) {
					controller.close();
				} else {
					currentBuffer.value = new Uint8Array(bufferByteLength);
					currentBuffer.offset = 0;
				}
			},
			cancel() {
				operationsStack.length = 0;
			},
		},
		{ highWaterMark: bufferByteLength },
	);
}

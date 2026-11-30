import { type CurrentEncodeBuffer, type EncodeOperationsStack, type EncoderSets } from "@scripts/codec";

const bufferByteLength = 65_536;
// A string fragment needs its header, one complete UTF-8 character, and an end byte.
const minimumRemainingByteLength = 8;
const bufferFlushOffset = bufferByteLength - minimumRemainingByteLength;

class _CurrentEncodeBuffer implements CurrentEncodeBuffer {
	public value = new Uint8Array(bufferByteLength);

	public offset = 0;
}

export function encode(
	value: unknown,
	encoderSets: EncoderSets,
) {
	const operationsStack: EncodeOperationsStack = [];
	const operationsStore = encoderSets.createOperationStore();
	const currentBuffer: CurrentEncodeBuffer = new _CurrentEncodeBuffer();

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

import { createDecoderOperationsStore, type CurrentDecodeBuffer, type DecodeOperationsStack, type DecoderSets, type LastProcessedValue } from "@scripts/codec";

export interface DecodeStream {
	push(chunk: Uint8Array): boolean;
	finish(): unknown;
}

export function createDecodeSyncStream(
	decoderSets: DecoderSets,
): DecodeStream {
	const operationsStack: DecodeOperationsStack = [];
	const operationsStore = createDecoderOperationsStore();
	const lastProcessedValue: LastProcessedValue = { value: undefined };
	const currentBuffer: CurrentDecodeBuffer = {
		value: new Uint8Array(0),
		offset: 0,
	};

	let started = false;

	return {
		push(chunk) {
			if (chunk.length === 0) {
				return started && operationsStack.length === 0;
			}

			if (started && operationsStack.length === 0) {
				return false;
			}

			currentBuffer.value = chunk;
			currentBuffer.offset = 0;

			if (!started) {
				started = true;

				decoderSets.findAndStart(
					currentBuffer,
					lastProcessedValue,
					operationsStore,
					operationsStack,
				);
			}

			while (currentBuffer.offset < chunk.length) {
				const operation = operationsStack.pop();

				if (!operation) {
					throw new Error("Unexpected trailing bytes");
				}

				operation.exec(
					currentBuffer,
					lastProcessedValue,
					operationsStack,
					decoderSets,
					operationsStore,
				);
			}

			return operationsStack.length === 0;
		},
		finish() {
			return lastProcessedValue.value;
		},
	};
}

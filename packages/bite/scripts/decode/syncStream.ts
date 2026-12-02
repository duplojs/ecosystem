import { popOperation, type DecodeStringCache, createDecoderOperationsStore, type CurrentDecodeBuffer, type DecodeOperationsStack, type DecoderSets, type LastProcessedValue } from "@scripts/codec";

export interface DecodeStream {
	push(chunk: Uint8Array): boolean;
	finish(): unknown;
}

export function createDecodeSyncStream(
	decoderSets: DecoderSets,
): DecodeStream {
	const operationsStack: DecodeOperationsStack = {
		value: new Array(10),
		cursor: 0,
	};
	const operationsStore = createDecoderOperationsStore();
	const stringCache: DecodeStringCache = [];
	const lastProcessedValue: LastProcessedValue = { value: undefined };
	const currentBuffer: CurrentDecodeBuffer = {
		value: new Uint8Array(0),
		offset: 0,
	};

	let started = false;

	return {
		push(chunk) {
			if (chunk.length === 0) {
				return started && operationsStack.cursor === 0;
			}

			if (started && operationsStack.cursor === 0) {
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
					stringCache,
				);
			}

			while (currentBuffer.offset < chunk.length) {
				if (operationsStack.cursor === 0) {
					throw new Error("Unexpected trailing bytes");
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

			return operationsStack.cursor === 0;
		},
		finish() {
			return lastProcessedValue.value;
		},
	};
}

import { getDecodeStringCacheValue } from "../../stringCache";
import { pushOperation } from "../../../operationsStack";
import { type DecodeOperation, type CurrentDecodeBuffer, type LastProcessedValue, type DecodeOperationsStack, type DecodeStringCache } from "@scripts/codec/decoder/base";
import { type DecoderSets } from "../../decoderSets";
import { type DecoderOperationsStore } from "../../decoderOperationsStore";

export class StringCacheDecodeOperation implements DecodeOperation {
	public isBeingUsed = false;

	public firstByte: number | undefined = undefined;

	public init(): void {
		this.isBeingUsed = true;
	}

	public exec(
		currentBuffer: CurrentDecodeBuffer,
		lastProcessedValue: LastProcessedValue,
		operationsStack: DecodeOperationsStack,
		stringCache: DecodeStringCache,
		decoderSets: DecoderSets,
		operationsStore: DecoderOperationsStore,
	): void {
		if (this.firstByte !== undefined) {
			const cacheIndex = (this.firstByte << 8) | currentBuffer.value[currentBuffer.offset++]!;
			this.firstByte = undefined;
			lastProcessedValue.value = getDecodeStringCacheValue(stringCache, cacheIndex);
		} else if (currentBuffer.value.length - currentBuffer.offset === 1) {
			this.firstByte = currentBuffer.value[currentBuffer.offset++];
			pushOperation(operationsStack, this);
			return;
		} else {
			const cacheIndex = (currentBuffer.value[currentBuffer.offset]! << 8)
				| currentBuffer.value[currentBuffer.offset + 1]!;
			currentBuffer.offset += 2;
			lastProcessedValue.value = getDecodeStringCacheValue(stringCache, cacheIndex);
		}

		this.isBeingUsed = false;
	}
}

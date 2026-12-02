import { addDecodeStringCache } from "../../stringCache";
import { pushOperation } from "../../../operationsStack";
import { endByte, maxCachedStringLength } from "@scripts/constants";
import { type DecodeOperationsStack, type LastProcessedValue, type DecodeOperation, type CurrentDecodeBuffer, type DecodeStringCache } from "@scripts/codec/decoder/base";
import { type DecoderSets } from "@scripts/codec/decoder/decoderSets";

const defaultTextDecoderParams = {
	ignoreBOM: true,
	fatal: true,
};
const defaultDecodeParams = { stream: true };

export class StringDecodeOperation implements DecodeOperation {
	public isBeingUsed = false;

	public value = "";

	public fragmentIsStart = false;

	public chunkLength: undefined | Uint8Array | number = undefined;

	public decoder = new TextDecoder("utf-8", defaultTextDecoderParams);

	public init(): void {
		this.isBeingUsed = true;
		this.chunkLength = undefined;
		this.fragmentIsStart = false;
	}

	public exec(
		currentBuffer: CurrentDecodeBuffer,
		lastProcessedValue: LastProcessedValue,
		operationsStack: DecodeOperationsStack,
		stringCache: DecodeStringCache,
		decoderSets: DecoderSets,
	): void {
		if (this.fragmentIsStart === false) {
			if (currentBuffer.value[currentBuffer.offset] === endByte) {
				currentBuffer.offset += 1;
				this.isBeingUsed = false;
				this.value += this.decoder.decode();
				lastProcessedValue.value = this.value;
				if (this.value && this.value.length < maxCachedStringLength) {
					addDecodeStringCache(stringCache, this.value);
				}
				this.value = "";
				return;
			} else {
				currentBuffer.offset += 1;
				this.fragmentIsStart = true;
			}
		}

		if (currentBuffer.offset === currentBuffer.value.length) {
			pushOperation(operationsStack, this);
			return;
		}

		if (this.chunkLength === undefined) {
			if (currentBuffer.value.length - currentBuffer.offset === 1) {
				this.chunkLength = currentBuffer.value.subarray(currentBuffer.offset);
				currentBuffer.offset += 1;
				pushOperation(operationsStack, this);
				return;
			} else {
				this.chunkLength = (
					(currentBuffer.value[currentBuffer.offset]! << 8)
					| currentBuffer.value[currentBuffer.offset + 1]!
				);
				currentBuffer.offset += 2;
			}
		}

		if (this.chunkLength instanceof Uint8Array) {
			this.chunkLength = (this.chunkLength[0]! << 8) | currentBuffer.value[currentBuffer.offset]!;
			currentBuffer.offset += 1;
		}

		const chunkContentBuffer = currentBuffer.value.subarray(
			currentBuffer.offset,
			currentBuffer.offset + this.chunkLength,
		);

		this.value += this.decoder.decode(
			chunkContentBuffer,
			defaultDecodeParams,
		);

		this.chunkLength -= chunkContentBuffer.length;

		currentBuffer.offset += chunkContentBuffer.length;

		if (this.chunkLength === 0) {
			this.fragmentIsStart = false;
			this.chunkLength = undefined;
		}

		pushOperation(operationsStack, this);
	}
}

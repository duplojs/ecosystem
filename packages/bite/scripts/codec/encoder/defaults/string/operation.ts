import { endByte, endByteLength } from "@scripts/constants";
import { type CurrentEncodeBuffer, type EncodeOperation, type EncodeOperationsStack } from "@scripts/codec/encoder/base";
import { type EncoderSets } from "../../encoderSets";
import { stringFragmentStartByte } from "@scripts/codec/stringConstants";

const textEncoder = new TextEncoder();
const chunkPrefixByteLength = 2;
const fragmentStartByteLength = 1;
const fragmentHeaderByteLength = fragmentStartByteLength + chunkPrefixByteLength;
const chunkEndByteOffset = -endByteLength;

export class StringEncodeOperation implements EncodeOperation {
	public isBeingUsed = false;

	public value = "";

	public offset = 0;

	public init(value: string): void {
		this.isBeingUsed = true;
		this.value = value;
		this.offset = 0;
	}

	public exec(
		currentBuffer: CurrentEncodeBuffer,
		operationsStack: EncodeOperationsStack,
		encoderSets: EncoderSets,
	): void {
		const fragmentOffset = currentBuffer.offset;
		const chunkBuffer = currentBuffer.value.subarray(
			fragmentOffset + fragmentHeaderByteLength,
			chunkEndByteOffset,
		);
		const { read, written } = textEncoder.encodeInto(
			this.value.slice(this.offset),
			chunkBuffer,
		);

		currentBuffer.value[fragmentOffset] = stringFragmentStartByte;
		currentBuffer.value[fragmentOffset + 1] = written >>> 8;
		currentBuffer.value[fragmentOffset + 2] = written & 0xFF;
		currentBuffer.offset += fragmentHeaderByteLength + written;
		this.offset += read;

		if (this.offset === this.value.length) {
			this.isBeingUsed = false;
			this.value = "";
			currentBuffer.value[currentBuffer.offset++] = endByte;
		} else {
			operationsStack.push(this);
		}
	}
}

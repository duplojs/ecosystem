import { endByte, endByteLength } from "@scripts/constants";
import { type CurrentEncodeBuffer, type EncodeOperation, type EncodeOperationsStack } from "@scripts/codec/encoder/base";
import { type EncoderSets } from "../../encoderSets";
import { stringFragmentStartByte } from "@scripts/codec/stringConstants";

const textEncoder = new TextEncoder();
const fragmentStartByteLength = 1;
const chunkPrefixByteLength = 2;
const maxChunkByteLength = 65_536;
const fragmentHeaderByteLength = fragmentStartByteLength + chunkPrefixByteLength;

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
	): void {
		const bufferOffset = currentBuffer.offset;

		const currentMaxChunkByteLength = Math.min(
			currentBuffer.value.length - bufferOffset,
			maxChunkByteLength,
		);

		const startChunkBufferOffset = bufferOffset + fragmentHeaderByteLength;
		const chunkBuffer = currentBuffer.value.subarray(
			startChunkBufferOffset,
			startChunkBufferOffset + currentMaxChunkByteLength - endByteLength,
		);

		const { read, written } = textEncoder.encodeInto(
			this.value.slice(this.offset),
			chunkBuffer,
		);

		currentBuffer.value[bufferOffset] = stringFragmentStartByte;
		currentBuffer.value[bufferOffset + 1] = written >>> 8;
		currentBuffer.value[bufferOffset + 2] = written & 0xFF;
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

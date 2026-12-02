import { writeByte, writeUint16 } from "../../buffer";
import { pushOperation } from "../../../operationsStack";
import { endByte, endByteLength } from "@scripts/constants";
import { type EncodeStringCache, type CurrentEncodeBuffer, type EncodeOperation, type EncodeOperationsStack } from "@scripts/codec/encoder/base";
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

		const startChunkBufferOffset = bufferOffset + fragmentHeaderByteLength;

		const currentMaxChunkByteLength = Math.min(
			currentBuffer.value.length - startChunkBufferOffset,
			maxChunkByteLength,
		);

		const chunkBuffer = currentBuffer.value.subarray(
			startChunkBufferOffset,
			startChunkBufferOffset + currentMaxChunkByteLength - endByteLength,
		);

		const { read, written } = textEncoder.encodeInto(
			this.value.slice(this.offset),
			chunkBuffer,
		);

		writeByte(currentBuffer, stringFragmentStartByte);
		writeUint16(currentBuffer, written);
		currentBuffer.offset += written;
		this.offset += read;

		if (this.offset === this.value.length) {
			this.isBeingUsed = false;
			this.value = "";
			writeByte(currentBuffer, endByte);
		} else {
			pushOperation(operationsStack, this);
		}
	}
}

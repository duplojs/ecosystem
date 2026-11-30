import { endByte, endByteLength } from "@scripts/constants";
import { type EncodeOperation, type EncodeOperationsStack } from "@scripts/codec/encoder/base";
import { type EncoderSets } from "../../encoderSets";
import { stringFragmentStartByte } from "@scripts/codec/stringConstants";

const textEncoder = new TextEncoder();
const chunkPrefixByteLength = 2;
const fragmentStartByteLength = 1;
const fragmentHeaderByteLength = fragmentStartByteLength + chunkPrefixByteLength;
const fragmentOverheadByteLength = fragmentHeaderByteLength + endByteLength;
const chunkEndByteOffset = -endByteLength;
const maxChunkByteLength = 65_535;

export class StringEncodeOperation implements EncodeOperation {
	public isBeingUsed = false;

	public value = "";

	public fragmentWithEndByteLength = 0;

	public offset = 0;

	public init(
		value: string,
	): void {
		this.isBeingUsed = true;
		this.value = value;
		this.offset = 0;
		this.fragmentWithEndByteLength = Math.min(
			maxChunkByteLength,
			this.value.length * 3,
		) + fragmentOverheadByteLength;
	}

	public exec(
		controller: ReadableByteStreamController,
		operationsStack: EncodeOperationsStack,
		encoderSets: EncoderSets,
	): void {
		const buffer = new Uint8Array(this.fragmentWithEndByteLength);
		buffer[0] = stringFragmentStartByte;

		const chunkBuffer = buffer.subarray(
			fragmentHeaderByteLength,
			chunkEndByteOffset,
		);

		const { read, written } = textEncoder.encodeInto(
			this.value.slice(this.offset),
			chunkBuffer,
		);

		buffer[1] = written >>> 8;
		buffer[2] = written & 0xFF;

		this.offset += read;
		const outputByteLength = fragmentHeaderByteLength + written;

		if (this.offset === this.value.length) {
			this.isBeingUsed = false;
			this.value = "";
			buffer[outputByteLength] = endByte;
			controller.enqueue(
				buffer.subarray(0, outputByteLength + endByteLength),
			);
		} else {
			operationsStack.push(this);
			controller.enqueue(
				buffer.subarray(0, outputByteLength),
			);
		}
	}
}

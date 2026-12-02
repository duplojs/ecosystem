import { pushOperation } from "../../../operationsStack";
import { type DecodeOperationsStack, type LastProcessedValue, type DecodeOperation, type CurrentDecodeBuffer, type DecodeStringCache } from "@scripts/codec/decoder/base";
import { type DecoderSets } from "@scripts/codec/decoder/decoderSets";
import { type DecoderOperationsStore } from "../../decoderOperationsStore";

const maxByteNumberLength = 8;

export class NumberDecodeOperation implements DecodeOperation {
	public isBeingUsed = false;

	public content = new Uint8Array(8);

	public dataView = new DataView(this.content.buffer);

	public offset = 0;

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
		const byteLength = Math.min(
			currentBuffer.value.length - currentBuffer.offset,
			maxByteNumberLength - this.offset,
		);

		this.content.set(
			currentBuffer.value.subarray(
				currentBuffer.offset,
				currentBuffer.offset + byteLength,
			),
			this.offset,
		);

		this.offset += byteLength;
		currentBuffer.offset += byteLength;

		if (this.offset === maxByteNumberLength) {
			lastProcessedValue.value = this.dataView.getFloat64(0, true);

			this.offset = 0;
			this.isBeingUsed = false;
		} else {
			pushOperation(operationsStack, this);
		}
	}
}

import { type CurrentEncodeBuffer, type EncodeOperation, type EncodeOperationsStack } from "@scripts/codec/encoder/base";
import { type EncoderSets } from "../../encoderSets";
import { type EncoderOperationsStore } from "../../encoderOperationsStore";

export class NumberEncodeOperation implements EncodeOperation {
	public isBeingUsed = false;

	public value = 0;

	private dataView: DataView<ArrayBuffer> | undefined;

	public init(
		value: number,
	): void {
		this.isBeingUsed = true;
		this.value = value;
	}

	public exec(
		currentBuffer: CurrentEncodeBuffer,
		operationsStack: EncodeOperationsStack,
		encoderSets: EncoderSets,
		encoderOperationsStore: EncoderOperationsStore,
	): void {
		if (this.dataView?.buffer !== currentBuffer.value.buffer) {
			this.dataView = new DataView(currentBuffer.value.buffer);
		}

		this.dataView.setFloat64(currentBuffer.offset, this.value, true);
		currentBuffer.offset += 8;
		this.isBeingUsed = false;
	}
}

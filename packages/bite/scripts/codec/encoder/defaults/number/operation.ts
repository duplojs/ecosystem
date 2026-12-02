import { writeFloat64 } from "../../buffer";
import { type CurrentEncodeBuffer, type EncodeOperation } from "@scripts/codec/encoder/base";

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
	): void {
		if (this.dataView?.buffer !== currentBuffer.value.buffer) {
			this.dataView = new DataView(currentBuffer.value.buffer);
		}

		writeFloat64(currentBuffer, this.value, this.dataView);
		this.isBeingUsed = false;
	}
}

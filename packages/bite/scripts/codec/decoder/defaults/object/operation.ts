import { pushOperation } from "../../../operationsStack";
import { type DecodeOperationsStack, type LastProcessedValue, type DecodeOperation, type CurrentDecodeBuffer, type DecodeStringCache } from "@scripts/codec/decoder/base";
import { type DecoderSets } from "@scripts/codec/decoder/decoderSets";
import { type DecoderOperationsStore } from "../../decoderOperationsStore";
import { endByte } from "@scripts/constants";

const defaultValue = {};

export class ObjectDecodeOperation implements DecodeOperation {
	public isBeingUsed = false;

	public value: object = defaultValue;

	public currentKey: string | undefined = undefined;

	public awaitKey = false;

	public awaitValue = false;

	public init(
		value: object,
	): void {
		this.isBeingUsed = true;
		this.value = value;
	}

	public exec(
		currentBuffer: CurrentDecodeBuffer,
		lastProcessedValue: LastProcessedValue,
		operationsStack: DecodeOperationsStack,
		stringCache: DecodeStringCache,
		decoderSets: DecoderSets,
		operationsStore: DecoderOperationsStore,
	): void {
		if (this.awaitKey) {
			this.awaitKey = false;
			this.currentKey = lastProcessedValue.value as string;
		} else {
			if (this.currentKey !== undefined) {
				this.value[this.currentKey as never] = lastProcessedValue.value as never;
				this.currentKey = undefined;
			}

			if (currentBuffer.offset === currentBuffer.value.length) {
				pushOperation(operationsStack, this);
				return;
			}

			if (currentBuffer.value[currentBuffer.offset] === endByte) {
				currentBuffer.offset += 1;
				lastProcessedValue.value = this.value;
				this.value = defaultValue;
				this.isBeingUsed = false;
				return;
			}

			this.awaitKey = true;
		}

		pushOperation(operationsStack, this);
		decoderSets.findAndStart(
			currentBuffer,
			lastProcessedValue,
			operationsStore,
			operationsStack,
			stringCache,
		);
	}
}

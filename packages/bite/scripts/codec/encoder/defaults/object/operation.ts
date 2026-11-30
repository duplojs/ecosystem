import { type CurrentEncodeBuffer, type EncodeOperation, type EncodeOperationsStack } from "@scripts/codec/encoder/base";
import { type EncoderSets } from "../../encoderSets";
import { endByte } from "@scripts/constants";
import { type EncoderOperationsStore } from "../../encoderOperationsStore";

const defaultValue = {};
const defaultKeys: string[] = [];

export class ObjectEncodeOperation implements EncodeOperation {
	public isBeingUsed = false;

	public value: object = defaultValue;

	public keys: string[] = defaultKeys;

	public currentKey: string | undefined = undefined;

	public init(
		value: object,
		keys: string[],
	): void {
		this.isBeingUsed = true;
		this.value = value;
		this.keys = keys;
	}

	public exec(
		currentBuffer: CurrentEncodeBuffer,
		operationsStack: EncodeOperationsStack,
		encoderSets: EncoderSets,
		encoderOperationsStore: EncoderOperationsStore,
	): void {
		if (this.keys.length === 0 && this.currentKey === undefined) {
			this.isBeingUsed = false;
			this.value = defaultValue;
			this.keys = defaultKeys;
			currentBuffer.value[currentBuffer.offset++] = endByte;
			return;
		}

		if (this.currentKey !== undefined) {
			operationsStack.push(this);
			encoderSets.findAndStart(
				this.value[this.currentKey as never],
				currentBuffer,
				encoderOperationsStore,
				operationsStack,
			);
			this.currentKey = undefined;
			return;
		}

		const currentKey = this.keys.pop();
		if (currentKey !== undefined) {
			this.currentKey = currentKey;
			operationsStack.push(this);
			encoderSets.findAndStart(
				currentKey,
				currentBuffer,
				encoderOperationsStore,
				operationsStack,
			);
		}
	}
}

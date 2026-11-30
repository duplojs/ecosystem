import { type EncodeOperation, type EncodeOperationsStack } from "@scripts/codec/encoder/base";
import { type EncoderSets } from "../../encoderSets";
import { endByte, endByteLength } from "@scripts/constants";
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
		controller: ReadableByteStreamController,
		operationsStack: EncodeOperationsStack,
		encoderSets: EncoderSets,
		encoderOperationsStore: EncoderOperationsStore,
	): void {
		if (this.keys.length === 0 && this.currentKey === undefined) {
			this.isBeingUsed = false;
			this.value = defaultValue;
			this.keys = defaultKeys;
			const endBuffer = new Uint8Array(endByteLength);
			endBuffer[0] = endByte;
			controller.enqueue(endBuffer);
			return;
		}

		if (this.currentKey !== undefined) {
			operationsStack.push(this);
			encoderSets.findAndStart(
				this.value[this.currentKey as never],
				controller,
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
				controller,
				encoderOperationsStore,
				operationsStack,
			);
		}
	}
}

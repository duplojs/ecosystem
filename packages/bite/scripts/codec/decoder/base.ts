import { type DecoderOperationsStore } from "./decoderOperationsStore";
import { type DecoderSets } from "./decoderSets";

export interface LastProcessedValue {
	value: unknown;
}
export interface CurrentBuffer {
	value: Uint8Array;
	offset: number;
}
export interface DecodeOperation {
	isBeingUsed: boolean;
	init(
		...args: unknown[]
	): void;
	exec(
		currentBuffer: CurrentBuffer,
		lastProcessedValue: LastProcessedValue,
		operationsStack: DecodeOperationsStack,
		decoderSets: DecoderSets,
		operationsStore: DecoderOperationsStore,
	): void;
}
export type DecodeOperationsStack = DecodeOperation[];

export interface Decoder<
	GenericOperationConstructor extends (new() => DecodeOperation) = (new() => DecodeOperation),
> {
	readonly byteIdentifier: number;
	readonly operationConstructor: GenericOperationConstructor;
	start(
		currentBuffer: CurrentBuffer,
		lastProcessedValue: LastProcessedValue,
		operation: InstanceType<GenericOperationConstructor>,
		operationsStack: DecodeOperationsStack,
		decoderSets: DecoderSets,
		operationsStore: DecoderOperationsStore,
	): void;
}

export function createDecoder<
	GenericOperationConstructor extends (new() => DecodeOperation),
>(
	codec: Decoder<GenericOperationConstructor>,
): Decoder<GenericOperationConstructor> {
	return codec;
}

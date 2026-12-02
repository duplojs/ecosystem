import { type DecoderOperationsStore } from "./decoderOperationsStore";
import { type DecoderSets } from "./decoderSets";
import { type OperationsStack } from "../operationsStack";

export interface LastProcessedValue {
	value: unknown;
}
export interface CurrentDecodeBuffer {
	value: Uint8Array;
	offset: number;
}
export type DecodeStringCache = string[];
export interface DecodeOperation {
	isBeingUsed: boolean;
	init(
		...args: unknown[]
	): void;
	exec(
		currentBuffer: CurrentDecodeBuffer,
		lastProcessedValue: LastProcessedValue,
		operationsStack: DecodeOperationsStack,
		stringCache: DecodeStringCache,
		decoderSets: DecoderSets,
		operationsStore: DecoderOperationsStore,
	): void;
}
export type DecodeOperationsStack = OperationsStack<DecodeOperation>;

export interface Decoder<
	GenericOperationConstructor extends (new() => DecodeOperation) = (new() => DecodeOperation),
> {
	readonly byteIdentifier: number;
	readonly operationConstructor: GenericOperationConstructor;
	start(
		currentBuffer: CurrentDecodeBuffer,
		lastProcessedValue: LastProcessedValue,
		operation: InstanceType<GenericOperationConstructor>,
		operationsStack: DecodeOperationsStack,
		stringCache: DecodeStringCache,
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

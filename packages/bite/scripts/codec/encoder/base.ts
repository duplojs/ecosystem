import { type EncoderOperationsStore } from "./encoderOperationsStore";
import { type EncoderSets } from "./encoderSets";
import { type OperationsStack } from "../operationsStack";

export type EncoderValueConstructor = object | null | undefined;
export type GetEncoderInstance<
	GenericConstructor extends EncoderValueConstructor,
> = GenericConstructor extends (abstract new(...args: never[]) => infer GenericInstance)
	? GenericInstance
	: GenericConstructor;
export interface CurrentEncodeBuffer {
	value: Uint8Array<ArrayBuffer>;
	offset: number;
}

export interface EncodeStringCache {
	store: Record<string, number>;
	offset: number;
}
export interface EncodeOperation {
	isBeingUsed: boolean;
	init(
		...args: unknown[]
	): void;
	exec(
		currentBuffer: CurrentEncodeBuffer,
		operationsStack: EncodeOperationsStack,
		stringCache: EncodeStringCache,
		encoderSets: EncoderSets,
		encoderOperationsStore: EncoderOperationsStore
	): void;
}
export type EncodeOperationsStack = OperationsStack<EncodeOperation>;

export interface Encoder<
	GenericValueConstructor extends EncoderValueConstructor = EncoderValueConstructor,
	GenericOperationConstructor extends (new() => EncodeOperation) = (new() => EncodeOperation),
> {
	readonly byteIdentifier: number;
	readonly valueConstructor: GenericValueConstructor;
	readonly operationConstructor: GenericOperationConstructor;
	start(
		value: GetEncoderInstance<GenericValueConstructor>,
		currentBuffer: CurrentEncodeBuffer,
		byteIdentifier: number,
		operation: InstanceType<GenericOperationConstructor>,
		operationsStack: EncodeOperationsStack,
		stringCache: EncodeStringCache,
		encoderSets: EncoderSets,
		encoderOperationsStore: EncoderOperationsStore
	): void;
}

export function createEncoder<
	GenericConstructor extends EncoderValueConstructor,
	GenericOperationConstructor extends (new() => EncodeOperation),
>(
	codec: Encoder<GenericConstructor, GenericOperationConstructor>,
): Encoder<GenericConstructor, GenericOperationConstructor> {
	return codec;
}

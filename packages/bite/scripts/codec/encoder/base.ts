import { type EncoderOperationsStore } from "./encoderOperationsStore";
import { type EncoderSets } from "./encoderSets";

export type EncoderValueConstructor = object | null | undefined;
export type GetEncoderInstance<
	GenericConstructor extends EncoderValueConstructor,
> = GenericConstructor extends (abstract new(...args: never[]) => infer GenericInstance)
	? GenericInstance
	: GenericConstructor;
export interface EncodeOperation {
	isBeingUsed: boolean;
	init(
		...args: unknown[]
	): void;
	exec(
		controller: ReadableByteStreamController,
		operationsStack: EncodeOperationsStack,
		encoderSets: EncoderSets,
		encoderOperationsStore: EncoderOperationsStore
	): void;
}
export type EncodeOperationsStack = EncodeOperation[];

export interface Encoder<
	GenericValueConstructor extends EncoderValueConstructor = EncoderValueConstructor,
	GenericOperationConstructor extends (new() => EncodeOperation) = (new() => EncodeOperation),
> {
	readonly byteIdentifier: number;
	readonly valueConstructor: GenericValueConstructor;
	readonly operationConstructor: GenericOperationConstructor;
	start(
		value: GetEncoderInstance<GenericValueConstructor>,
		controller: ReadableByteStreamController,
		byteIdentifier: number,
		operation: InstanceType<GenericOperationConstructor>,
		operationsStack: EncodeOperationsStack,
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

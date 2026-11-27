import type * as DCommon from "@scripts/common";

export interface Stack<
	GenericValue extends unknown = unknown,
> extends Iterable<GenericValue, unknown> {
	readonly push: DCommon.Forward<(...values: GenericValue[]) => number>;
	readonly pop: DCommon.Forward<() => GenericValue | undefined>;
}

export function createStack<
	GenericValue extends unknown = unknown,
>(
	defaultValue?: Iterable<GenericValue>,
): Stack<GenericValue> {
	const stack: GenericValue[] = defaultValue ? [...defaultValue] : [];

	return stack;
}

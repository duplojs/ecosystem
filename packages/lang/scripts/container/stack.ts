import type * as DCommon from "@scripts/common";
import type * as DKind from "@scripts/kind";
import { createKind } from "./kind";

export const stackKind = createKind("stack");

export interface Stack<
	GenericValue extends unknown = unknown,
> extends DKind.Kind<typeof stackKind>, Iterable<GenericValue, unknown> {
	readonly length: number;
	readonly push: DCommon.Forward<(...values: GenericValue[]) => number>;
	readonly pop: DCommon.Forward<() => GenericValue | undefined>;
	readonly clear: DCommon.Forward<() => void>;
}

function clearStack(this: unknown[]): void {
	this.length = 0;
}

export function createStack<
	GenericValue extends unknown = unknown,
>(
	defaultValue?: Iterable<GenericValue>,
): Stack<GenericValue> {
	const stack = (defaultValue ? [...defaultValue] : []) as GenericValue[] & { clear(): void };
	stack.clear = clearStack;

	return stackKind.setTo(stack, null);
}

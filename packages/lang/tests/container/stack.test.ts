import type * as DCommon from "@scripts/common";
import * as DContainer from "@scripts/container";
import type * as DKind from "@scripts/kind";

describe("createStack", () => {
	it("returns an empty array with unknown or explicit value types", () => {
		const stack = DContainer.createStack();
		const typed = DContainer.createStack<number>();

		type _CheckStack = DCommon.ExpectType<typeof stack, DContainer.Stack<unknown>, "strict">;
		type _CheckTyped = DCommon.ExpectType<typeof typed, DContainer.Stack<number>, "strict">;

		expect(stack).toBeInstanceOf(Array);
		expect([...stack]).toStrictEqual([]);
		expect(stack.length).toBe(0);
		expect(stack.pop()).toBeUndefined();
		expect(typed.pop()).toBeUndefined();
	});

	it("copies the default iterable and infers its value type", () => {
		const input = [1, 2, 3] as const;
		const stack = DContainer.createStack(input);

		type _CheckStack = DCommon.ExpectType<typeof stack, DContainer.Stack<1 | 2 | 3>, "strict">;

		expect(stack).toBeInstanceOf(Array);
		expect(stack).not.toBe(input);
		expect([...stack]).toStrictEqual([1, 2, 3]);
		expect(stack.pop()).toBe(3);
		expect(stack.pop()).toBe(2);
		expect(stack.pop()).toBe(1);
		expect(stack.pop()).toBeUndefined();
		expect(input).toStrictEqual([1, 2, 3]);
	});

	it("consumes a non-array default iterable once", () => {
		const iterate = vi.fn(function *() {
			yield "first";
			yield "second";
		});
		const stack = DContainer.createStack({ [Symbol.iterator]: iterate });

		type _CheckStack = DCommon.ExpectType<typeof stack, DContainer.Stack<"first" | "second">, "strict">;

		expect(iterate).toHaveBeenCalledOnce();
		expect([...stack]).toStrictEqual(["first", "second"]);
		expect(stack.pop()).toBe("second");
	});

	it("pushes values and pops them in LIFO order", () => {
		const stack = DContainer.createStack<number>();
		const length = stack.push(1, 2);
		const last = stack.pop();

		type _CheckLength = DCommon.ExpectType<typeof length, number, "strict">;
		type _CheckLast = DCommon.ExpectType<typeof last, number | undefined, "strict">;

		expect(length).toBe(2);
		expect(stack.length).toBe(1);
		expect(last).toBe(2);
		expect(stack.push(3)).toBe(2);
		expect(stack.pop()).toBe(3);
		expect(stack.pop()).toBe(1);
		expect(stack.pop()).toBeUndefined();
	});

	it("iterates in insertion order without consuming the stack", () => {
		const stack = DContainer.createStack<string>();
		stack.push("first", "second");
		const iterator = stack[Symbol.iterator]();

		type _CheckIterator = DCommon.ExpectType<typeof iterator, ReturnType<Iterable<string, unknown>[typeof Symbol.iterator]>, "strict">;

		expect(iterator.next()).toStrictEqual({
			value: "first",
			done: false,
		});
		expect(iterator.next()).toStrictEqual({
			value: "second",
			done: false,
		});
		expect(iterator.next().done).toBe(true);
		expect([...stack]).toStrictEqual(["first", "second"]);
		expect(stack.pop()).toBe("second");
		expect([...stack]).toStrictEqual(["first"]);
	});

	it("preserves references and undefined values and keeps stacks independent", () => {
		const value = { id: 1 };
		const stack = DContainer.createStack<typeof value | undefined>();
		const other = DContainer.createStack<typeof value | undefined>();
		stack.push(value, undefined);

		expect([...stack]).toStrictEqual([value, undefined]);
		expect(stack.pop()).toBeUndefined();
		expect(stack.pop()).toBe(value);
		expect([...other]).toStrictEqual([]);
	});

	it.each([
		{ values: [] },
		{ values: [3] },
		{ values: [1, 2, 3] },
	])("clears $values and allows the same stack to be reused", ({ values }) => {
		const stack = DContainer.createStack(values);
		const other = DContainer.createStack(values);

		expect([...stack]).toStrictEqual(values);
		expect(stack.length).toBe(values.length);
		const result = stack.clear();

		type _CheckResult = DCommon.ExpectType<typeof result, void, "strict">;

		expect(result).toBeUndefined();
		expect(DContainer.stackKind.has(stack)).toBe(true);
		expect(stack.length).toBe(0);
		expect([...stack]).toStrictEqual([]);
		expect(stack.pop()).toBeUndefined();
		expect(stack[Symbol.iterator]().next().done).toBe(true);
		expect([...other]).toStrictEqual(values);
		expect(other.length).toBe(values.length);

		stack.clear();
		expect(stack.length).toBe(0);
		expect([...stack]).toStrictEqual([]);

		expect(stack.push(4, 5)).toBe(2);
		expect(stack.length).toBe(2);
		expect([...stack]).toStrictEqual([4, 5]);
		expect(stack.pop()).toBe(5);
		expect(stack.pop()).toBe(4);
		expect(stack.length).toBe(0);
	});

	it("carries the stack kind without branding the source or other containers", () => {
		const source = [1, 2];
		const stack = DContainer.createStack(source);
		const empty = DContainer.createStack();
		const input = stack as DContainer.Stack<number> | number[];

		expect(DContainer.stackKind.has(stack)).toBe(true);
		expect(DContainer.stackKind.has(empty)).toBe(true);
		expect(DContainer.stackKind.getValue(stack)).toBeNull();
		expect(DContainer.stackKind.getValue(empty)).toBeNull();
		expect(DContainer.stackKind.has(source)).toBe(false);
		expect(DContainer.stackKind.has(DContainer.createSet())).toBe(false);
		expect(DContainer.stackKind.has(DContainer.createMap())).toBe(false);
		expect(DContainer.setKind.has(stack)).toBe(false);
		expect(DContainer.mapKind.has(stack)).toBe(false);

		if (DContainer.stackKind.has(input)) {
			type _CheckInput = DCommon.ExpectType<typeof input, DContainer.Stack<number>, "strict">;

			expect(input).toBe(stack);
		} else {
			expect.unreachable("the stack must carry its kind");
		}
	});

	it("limits its interface to stack operations, readonly length, the iterator and the kind", () => {
		const stack = DContainer.createStack<number>();

		type _CheckKeys = DCommon.ExpectType<keyof typeof stack, "length" | "push" | "pop" | "clear" | typeof Symbol.iterator | DKind.KeySymbol, "strict">;
		type _CheckLength = DCommon.ExpectType<Pick<typeof stack, "length">, { readonly length: number }, "strict">;
		type _CheckPush = DCommon.ExpectType<typeof stack.push, (...values: number[]) => number, "strict">;
		type _CheckPop = DCommon.ExpectType<typeof stack.pop, () => number | undefined, "strict">;
		type _CheckClear = DCommon.ExpectType<typeof stack.clear, () => void, "strict">;

		// @ts-expect-error widening a mutable stack would permit incompatible writes
		const widened: DContainer.Stack<number | string> = stack;

		expect(widened).toBe(stack);
		expect(stack.push()).toBe(0);
	});
});

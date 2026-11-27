import type * as DCommon from "@scripts/common";
import * as DContainer from "@scripts/container";

describe("createStack", () => {
	it("returns an empty array with unknown or explicit value types", () => {
		const stack = DContainer.createStack();
		const typed = DContainer.createStack<number>();

		type _CheckStack = DCommon.ExpectType<typeof stack, DContainer.Stack<unknown>, "strict">;
		type _CheckTyped = DCommon.ExpectType<typeof typed, DContainer.Stack<number>, "strict">;

		expect(stack).toBeInstanceOf(Array);
		expect([...stack]).toStrictEqual([]);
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

	it("exposes only push, pop and the iterator in its interface", () => {
		const stack = DContainer.createStack<number>();

		type _CheckKeys = DCommon.ExpectType<keyof typeof stack, "push" | "pop" | typeof Symbol.iterator, "strict">;
		type _CheckPush = DCommon.ExpectType<typeof stack.push, (...values: number[]) => number, "strict">;
		type _CheckPop = DCommon.ExpectType<typeof stack.pop, () => number | undefined, "strict">;

		// @ts-expect-error widening a mutable stack would permit incompatible writes
		const widened: DContainer.Stack<number | string> = stack;

		expect(widened).toBe(stack);
		expect(stack.push()).toBe(0);
	});
});

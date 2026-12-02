import { popOperation, pushOperation, type OperationsStack } from "@scripts";

describe("operation stack helpers", () => {
	it("preserves LIFO order beyond the initial capacity and retains completed slots", () => {
		const stack: OperationsStack<object> = {
			value: new Array(10),
			cursor: 0,
		};
		const operations: object[] = [];
		for (let index = 0; index < 12; index++) {
			const operation = {};
			operations.push(operation);
			pushOperation(stack, operation);
		}

		expect(stack.cursor).toBe(12);
		for (let index = 11; index >= 0; index--) {
			expect(popOperation(stack)).toBe(operations[index]);
			expect(stack.value[index]).toBe(operations[index]);
		}
		expect(stack.cursor).toBe(0);
		expect(popOperation(stack)).toBeUndefined();
		expect(stack.cursor).toBe(0);

		const replacement = {};
		pushOperation(stack, replacement);

		expect(stack.cursor).toBe(1);
		expect(popOperation(stack)).toBe(replacement);
	});
});

export interface OperationsStack<GenericOperation> {
	value: GenericOperation[];
	cursor: number;
}

export function pushOperation<GenericOperation>(
	operationsStack: OperationsStack<GenericOperation>,
	operation: NoInfer<GenericOperation>,
): void {
	operationsStack.value[operationsStack.cursor++] = operation;
}

export function popOperation<GenericOperation>(
	operationsStack: OperationsStack<GenericOperation>,
): GenericOperation | undefined {
	if (operationsStack.cursor === 0) {
		return;
	}
	return operationsStack.value[--operationsStack.cursor];
}

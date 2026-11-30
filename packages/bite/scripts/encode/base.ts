import { type EncodeOperationsStack, type EncoderSets } from "@scripts/codec";

export function encode(
	value: unknown,
	encoderSets: EncoderSets,
) {
	const operationsStack: EncodeOperationsStack = [];
	const operationsStore = encoderSets.createOperationStore();

	return new ReadableStream({
		type: "bytes",
		start(controller) {
			encoderSets.findAndStart(
				value,
				controller,
				operationsStore,
				operationsStack,
			);
		},
		pull(controller) {
			if (operationsStack.length === 0) {
				controller.close();

				return;
			}

			do {
				const operation = operationsStack.pop();

				if (!operation) {
					break;
				}

				operation.exec(
					controller,
					operationsStack,
					encoderSets,
					operationsStore,
				);
			} while (
				controller.desiredSize !== null
				&& controller.desiredSize > 0
			);
		},
		cancel() {
			operationsStack.length = 0;
		},
	});
}

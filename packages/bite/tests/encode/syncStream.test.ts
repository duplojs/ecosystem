import { createEncoderSets, createEncodeSyncStream, stringEncoder } from "@scripts";

describe("createEncodeSyncStream operation stack", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("keeps completed slots without executing them again on subsequent pulls", () => {
		const encoders = createEncoderSets([stringEncoder]);
		const start = vi.spyOn(stringEncoder, "start");
		const stream = createEncodeSyncStream("cached", encoders);
		const [
			, , ,
			operation,
			operationsStack,
		] = start.mock.calls[0]!;

		expect(operationsStack.value).toHaveLength(10);
		expect(operationsStack.cursor).toBe(1);
		expect(stream.pull()).toBeInstanceOf(Uint8Array);
		expect(operationsStack.cursor).toBe(0);
		expect(operationsStack.value[0]).toBe(operation);
		expect(operation.isBeingUsed).toBe(false);
		expect(stream.pull()).toBeUndefined();
		expect(stream.pull()).toBeUndefined();
		expect(operationsStack.cursor).toBe(0);
		expect(operationsStack.value[0]).toBe(operation);
	});
});

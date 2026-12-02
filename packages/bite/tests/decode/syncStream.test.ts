import { createDecoderSets, createEncoderSets, createDecodeSyncStream, encodeToBuffer, numberDecoder, numberEncoder, objectDecoder, objectEncoder, stringCacheDecoder, stringDecoder, stringEncoder } from "@scripts";

describe("createDecodeSyncStream operation stack", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("resumes more than ten nested operations across single-byte chunks", () => {
		let value: Record<string, unknown> = {
			count: 42,
			label: "cached",
			repeated: "cached",
			empty: "",
		};
		for (let depth = 0; depth < 25; depth++) {
			value = { child: value };
		}
		const encoders = createEncoderSets([objectEncoder, stringEncoder, numberEncoder]);
		const decoders = createDecoderSets([objectDecoder, stringDecoder, stringCacheDecoder, numberDecoder]);
		const start = vi.spyOn(objectDecoder, "start");
		const stream = createDecodeSyncStream(decoders);
		const bytes = encodeToBuffer(value, encoders);

		for (const byte of bytes) {
			stream.push(new Uint8Array([byte]));
		}
		const [
			, , ,
			operationsStack,
		] = start.mock.calls[0]!;

		expect(stream.finish()).toStrictEqual(value);
		expect(operationsStack.cursor).toBe(0);
		expect(operationsStack.value.length).toBeGreaterThan(10);
		expect(operationsStack.value[0]).toBeDefined();
		expect(stream.push(new Uint8Array(0))).toBe(true);
		expect(stream.push(new Uint8Array([0]))).toBe(false);
		expect(operationsStack.cursor).toBe(0);
	});
});

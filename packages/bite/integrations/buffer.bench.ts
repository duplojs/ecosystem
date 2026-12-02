import * as BITE from "@duplojs/BITE";
import { numberTransferCases } from "./numberCases.ts";
import { stringTransferCases } from "./stringCases.ts";
import { objectTransferCases } from "./objectCases.ts";

const encoders = BITE.createEncoderSets([BITE.stringEncoder, BITE.objectEncoder, BITE.numberEncoder]);
const decoders = BITE.createDecoderSets([
	BITE.stringDecoder,
	BITE.objectDecoder,
	BITE.numberDecoder,
	BITE.stringCacheDecoder,
]);
const options = {
	time: 5000,
	iterations: 100,
	warmupTime: 100,
	warmupIterations: 20,
};
const cases = [
	// ...numberTransferCases,
	// ...stringTransferCases,
	...objectTransferCases,
];

describe.each(cases)("synchronous buffer: $name", ({ value }) => {
	// Prepare inputs once so each isolated stage only measures its own work.
	const json = JSON.stringify(value);
	const biteBuffer = BITE.encodeToBuffer(value, encoders);

	beforeAll(() => {
		expect(JSON.parse(json)).toStrictEqual(value);
		expect(BITE.decodeFromBuffer(biteBuffer, decoders)).toStrictEqual(value);
	});

	it("compares JSON.stringify with BITE.encodeToBuffer", async({ bench }) => {
		await bench.compare(
			bench("JSON.stringify", () => JSON.stringify(value)),
			bench("BITE.encodeToBuffer", () => BITE.encodeToBuffer(value, encoders)),
			options,
		);
	}, 100_000);

	it("compares JSON.parse with BITE.decodeFromBuffer", async({ bench }) => {
		await bench.compare(
			bench("JSON.parse", () => JSON.parse(json)),
			bench("BITE.decodeFromBuffer", () => BITE.decodeFromBuffer(biteBuffer, decoders)),
			options,
		);
	}, 100_000);
});

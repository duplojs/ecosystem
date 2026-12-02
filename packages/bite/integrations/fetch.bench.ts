import { startTransferServer, transferBite, transferJson } from "./server.ts";
import { numberTransferCases } from "./numberCases.ts";
import { stringTransferCases } from "./stringCases.ts";
import { objectTransferCases } from "./objectCases.ts";

const cases = [
	// ...numberTransferCases,
	// ...stringTransferCases,
	...objectTransferCases,
];

describe.each(cases)("fetch round trip: $name", ({ value }) => {
	let server: Awaited<ReturnType<typeof startTransferServer>> | undefined = undefined;

	beforeAll(async() => {
		server = await startTransferServer();
	});

	afterAll(async() => {
		await server?.close();
	});

	it("compares BITE with JSON", async({ bench }) => {
		const biteResult = await transferBite(server!.url, value);
		const jsonResult = await transferJson(server!.url, value);
		expect(biteResult).toStrictEqual(value);
		expect(jsonResult).toStrictEqual(value);

		await bench.compare(
			bench("BITE", async() => {
				await transferBite(server!.url, value);
			}),
			bench("JSON", async() => {
				await transferJson(server!.url, value);
			}),
			{
				time: 10_000,
				iterations: 1_000,
				warmupTime: 2_000,
				warmupIterations: 100,
			},
		);
	}, 100_000);
});

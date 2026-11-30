import { startTransferServer, transferBite, transferJson } from "./server";

import { codecBenchCases } from "./codecBenchCases";

describe.each(codecBenchCases)("fetch round trip: $name", ({ value }) => {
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
				time: 1_000,
				iterations: 100,
				warmupTime: 300,
			},
		);
	}, 900_000);
});

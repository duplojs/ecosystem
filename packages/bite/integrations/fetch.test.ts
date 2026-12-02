import { startTransferServer, transferBite, transferJson } from "./server.ts";
import { numberTransferCases } from "./numberCases.ts";
import { stringTransferCases } from "./stringCases.ts";
import { objectTransferCases } from "./objectCases.ts";

describe("fetch transfer through a Node HTTP server", () => {
	let server: Awaited<ReturnType<typeof startTransferServer>> | undefined = undefined;

	beforeAll(async() => {
		server = await startTransferServer();
	});

	afterAll(async() => {
		await server?.close();
	});

	it.each([
		...numberTransferCases,
		...stringTransferCases,
		...objectTransferCases,
	])("preserves $name with BITE and JSON", async({ value }) => {
		const biteResult = await transferBite(server!.url, value);
		const jsonResult = await transferJson(server!.url, value);

		expect(biteResult).toStrictEqual(value);
		expect(jsonResult).toStrictEqual(value);
	});

	it("preserves negative zero through HTTP", async() => {
		const result = await transferBite(server!.url, -0);

		expect(result).toBe(-0);
	});

	it("preserves nested and consecutive numbers through HTTP", async() => {
		const value = {
			integer: 42,
			negative: -12.5,
			nested: {
				zero: -0,
				fraction: 0.1,
				label: "number",
			},
		};
		const result = await transferBite(server!.url, value);

		expect(result).toStrictEqual(value);
	});

	it("uses the same value for the JSON comparison", async() => {
		const value = "Bonjour, été 🌍 — こんにちは";

		const result = await transferJson(server!.url, value);

		expect(result).toBe(value);
	});
});

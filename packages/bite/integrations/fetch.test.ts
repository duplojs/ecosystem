import { startTransferServer, transferBite, transferJson } from "./server";

describe("fetch transfer through a Node HTTP server", () => {
	let server: Awaited<ReturnType<typeof startTransferServer>> | undefined = undefined;

	beforeAll(async() => {
		server = await startTransferServer();
	});

	afterAll(async() => {
		await server?.close();
	});

	it.each([
		{
			name: "empty string",
			value: "",
		},
		{
			name: "ASCII",
			value: "Hello from BITE over HTTP!",
		},
		{
			name: "Unicode",
			value: "Bonjour, été 🌍 — こんにちは",
		},
		{
			name: "JSON escapes",
			value: "\"quoted\"\n\t\\path\u0000",
		},
		{
			name: "multiple fragments",
			value: "été 🌍".repeat(20_000),
		},
	])("preserves $name in both directions", async({ value }) => {
		const result = await transferBite(server!.url, value);

		expect(result).toBe(value);
	});

	it.each([
		{
			name: "empty object",
			value: {},
		},
		{
			name: "object with one property",
			value: { superProp: "value" },
		},
		{
			name: "object with more properties",
			value: {
				prop1: "",
				prop2: "Hello from BITE over HTTP!",
				prop3: "Bonjour, été 🌍 — こんにちは",
				prop4: "\"quoted\"\n\t\\path\u0000",
				prop5: "été 🌍".repeat(20_000),
			},
		},
		{
			name: "deep object",
			value: {
				prop1: "",
				sub: {
					prop2: "Hello from BITE over HTTP!",
					prop3: "Bonjour, été 🌍 — こんにちは",
					deep: {
						prop4: "\"quoted\"\n\t\\path\u0000",
						prop5: "été 🌍".repeat(20_000),
					},
				},
			},
		},
		{
			name: "huge object",
			value: Object.fromEntries(
				Array.from({ length: 10_000 }, (__, index) => [
					`property_${index}`,
					`Hello from BITE over HTTP! ${index}`,
				]),
			),
		},
	])("preserves $name in both directions", async({ value }) => {
		const result = await transferBite(server!.url, value);

		expect(result).toStrictEqual(value);
	});

	it("uses the same value for the JSON comparison", async() => {
		const value = "Bonjour, été 🌍 — こんにちは";

		const result = await transferJson(server!.url, value);

		expect(result).toBe(value);
	});
});

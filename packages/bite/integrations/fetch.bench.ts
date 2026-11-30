import { startTransferServer, transferBite, transferJson } from "./server";

const cases = [
	{
		name: "small ASCII",
		value: "Hello from BITE over HTTP!",
	},
	{
		name: "64 KiB ASCII",
		value: "a".repeat(65_536),
	},
	{
		name: "1 MiB ASCII",
		value: "a".repeat(1_048_576),
	},
	{
		name: "Unicode across fragments",
		value: "été 🌍".repeat(20_000),
	},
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
				},
			},
		},
	},
	{
		name: "large object",
		value: {
			id: "ord_8f92a4b7c",
			reference: "CMD-2026-00482",
			status: "confirmed",
			createdAt: "2026-11-30T13:42:18.000Z",
			customer: {
				id: "cus_72a9e3",
				firstName: "Thomas",
				lastName: "Martin",
				email: "thomas.martin@example.com",
				phone: "+33612345678",
				preferences: {
					language: "fr-FR",
					currency: "EUR",
					communication: "email",
				},
			},
			shipping: {
				method: "express",
				carrier: "Chronopost",
				trackingNumber: "XT829471635FR",
				address: {
					street: "24 rue des Lilas",
					complement: "Bâtiment B, deuxième étage",
					postalCode: "75011",
					city: "Paris",
					country: "France",
					instructions: "Déposer le colis auprès du gardien en cas d’absence.",
				},
			},
			billing: {
				company: "Martin Technologies",
				taxIdentifier: "FR12837492016",
				address: {
					street: "18 avenue de la République",
					postalCode: "75011",
					city: "Paris",
					country: "France",
				},
			},
			product: {
				id: "prd_91827",
				name: "Clavier mécanique sans fil",
				description: "Clavier mécanique compact avec switches tactiles, rétroéclairage personnalisable et connexion Bluetooth multipoint.",
				category: {
					id: "cat_42",
					name: "Périphériques informatiques",
					parent: {
						id: "cat_12",
						name: "Informatique",
					},
				},
				specifications: {
					color: "Graphite",
					layout: "AZERTY",
					material: "Aluminium",
					connectivity: "Bluetooth 5.3",
					manufacturer: {
						name: "Key Technologies",
						country: "Japan",
						website: "https://example.com",
					},
				},
			},
			payment: {
				id: "pay_93c71",
				method: "credit_card",
				status: "accepted",
				amount: "149.90",
				currency: "EUR",
				transaction: {
					provider: "stripe",
					reference: "txn_829174",
					authorizationCode: "AUTH-82719",
				},
			},
			metadata: {
				source: "web",
				channel: "direct",
				sessionId: "sess_98a72b31",
				userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
				campaign: {
					name: "Cyber Monday 2026",
					medium: "organic",
					source: "search",
				},
				notes: "Commande validée automatiquement après vérification des informations de paiement et de livraison.",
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
				time: 1_000,
				iterations: 100,
				warmupTime: 300,
			},
		);
	}, 900_000);
});

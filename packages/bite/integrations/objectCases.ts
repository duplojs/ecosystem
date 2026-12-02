export const objectTransferCases = [
	// {
	// 	name: "empty object",
	// 	value: {},
	// },
	// {
	// 	name: "object with one property",
	// 	value: { superProp: "value" },
	// },
	// {
	// 	name: "object with more properties",
	// 	value: {
	// 		prop1: "",
	// 		prop2: "Hello from BITE over HTTP!",
	// 		prop3: "Bonjour, été 🌍 — こんにちは",
	// 		prop4: "\"quoted\"\n\t\\path\u0000",
	// 	},
	// },
	// {
	// 	name: "deep object",
	// 	value: {
	// 		prop1: "",
	// 		sub: {
	// 			prop2: "Hello from BITE over HTTP!",
	// 			prop3: "Bonjour, été 🌍 — こんにちは",
	// 			deep: {
	// 				prop4: "\"quoted\"\n\t\\path\u0000",
	// 			},
	// 		},
	// 	},
	// },
	// {
	// 	name: "object with 10,000 string",
	// 	value: Object.fromEntries(
	// 		Array.from({ length: 10_000 }, (__, index) => [
	// 			`property_${index}`,
	// 			`Hello from BITE over HTTP! ${index}`,
	// 		]),
	// 	),
	// },
	// {
	// 	name: "object with large strings",
	// 	value: {
	// 		prop1: "",
	// 		prop2: "Hello from BITE over HTTP!",
	// 		prop3: "Bonjour, été 🌍 — こんにちは",
	// 		prop4: "\"quoted\"\n\t\\path\u0000",
	// 		prop5: "été 🌍".repeat(20_000),
	// 	},
	// },
	// {
	// 	name: "deep object with large strings",
	// 	value: {
	// 		prop1: "",
	// 		sub: {
	// 			prop2: "Hello from BITE over HTTP!",
	// 			prop3: "Bonjour, été 🌍 — こんにちは",
	// 			deep: {
	// 				prop4: "\"quoted\"\n\t\\path\u0000",
	// 				prop5: "été 🌍".repeat(20_000),
	// 			},
	// 		},
	// 	},
	// },
	// {
	// 	name: "object with numbers",
	// 	value: {
	// 		quantity: 42,
	// 		price: 12.5,
	// 		label: "order",
	// 		details: {
	// 			balance: -42,
	// 			taxRate: 0.1,
	// 		},
	// 	},
	// },
	// {
	// 	name: "object with 10,000 numbers",
	// 	value: Object.fromEntries(
	// 		Array.from({ length: 10_000 }, (__, index) => [
	// 			`number_${index}`,
	// 			((-1) ** index) * (index + 0.5),
	// 		]),
	// 	),
	// },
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
];

export const stringTransferCases = [
	{
		name: "empty string",
		value: "",
	},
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
		name: "Unicode",
		value: "Bonjour, été 🌍 — こんにちは",
	},
	{
		name: "JSON escapes",
		value: "\"quoted\"\n\t\\path\u0000",
	},
];

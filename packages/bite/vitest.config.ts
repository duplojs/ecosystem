import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		name: "@duplojs/BITE",
		environment: "node",
		globals: true,
		include: [
			"tests/**/*.test.ts",
			"integrations/**/*.test.ts",
		],
		benchmark: {
			include: [
				"tests/**/*.bench.ts",
				"integrations/**/*.bench.ts",
			],
		},
		typecheck: {
			enabled: true,
			tsconfig: "./tsconfig.test.json",
			include: ["tests/**/*.test-d.ts"],
			ignoreSourceErrors: true,
		},
	},
	resolve: {
		tsconfigPaths: true,
	},
});

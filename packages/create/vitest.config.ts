import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		name: "@duplojs/create",
		globals: true,
		exclude: [...configDefaults.exclude, "integrations/output/**"],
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

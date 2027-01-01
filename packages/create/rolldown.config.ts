import { defineConfig } from "rolldown";
import dts from "unplugin-dts/rolldown";

export default defineConfig({
	input: {
		"bin/index": "scripts/bin/index.ts",
	},
	external: [
		/^@duplojs\//,
		/^node:/,
	],
	platform: "node",
	tsconfig: "tsconfig.build.json",
	output: {
		dir: "dist",
		format: "esm",
		entryFileNames: "[name].mjs",
		preserveModules: true,
		preserveModulesRoot: "scripts",
		cleanDir: true,
	},
	plugins: [
		dts({
			entryRoot: "scripts",
			tsconfigPath: "tsconfig.build.json",
			outDirs: "dist",
			bundleTypes: false,
		}),
	],
});

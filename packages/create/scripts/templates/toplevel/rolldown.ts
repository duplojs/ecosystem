import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function rolldownTemplate(): TemplateEntry {
	const content = `import { defineConfig } from "rolldown";
import { dts } from "rolldown-plugin-dts";
import { generateRoutesTypesRolldown, generateSlicesRolldown } from "@duplojs/http/codeGenerator";
import * as DCommon from "@duplojs/lang/common";
import * as DPath from "@duplojs/lang/path";

export default defineConfig([
	{
		treeshake: true,
		external: [/^@duplojs\\//],
		tsconfig: "tsconfig.json",
		plugins: [
			generateRoutesTypesRolldown({
				tsconfig: DPath.declarePath("tsconfig.json"),
				pattern: ["**/src/infrastructure/http/routes"],
			}),
			...dts({
				generator: "tsgo",
				tsconfig: "tsconfig.json",
				emitDtsOnly: true,
				tsgo: {
					moduleUrl: import.meta.resolve("typescript"),
					vfs: true,
				},
			}),
		],
		output: {
			dir: "dist/sdk/routes",
			cleanDir: true,
		},
	},
	{
		treeshake: true,
		external: [/^@duplojs\\//],
		tsconfig: "tsconfig.json",
		plugins: [
			generateSlicesRolldown({
				workDirectory: DPath.declarePath("src"),
				slices: [
					{
						name: DCommon.cast("domains"),
						pattern: [
							"business/domains/entities",
							"business/domains/refinements",
							"business/domains/types",
						],
					},
				],
			}),
			...dts({
				generator: "tsgo",
				tsconfig: "tsconfig.json",
				tsgo: {
					moduleUrl: import.meta.resolve("typescript"),
					vfs: true,
				},
			}),
		],
		output: {
			dir: "dist/sdk/slices",
			format: "esm",
			cleanDir: true,
		},
	},
]);
`;

	return {
		path: DPath.declarePath("rolldown.sdk.config.ts"),
		content,
	};
}

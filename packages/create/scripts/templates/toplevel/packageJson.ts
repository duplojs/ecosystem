import * as DPath from "@duplojs/lang/path";
import { type PackageVersion } from "@scripts/getVersion";
import { type PackageName } from "@scripts/normalizePackageName";
import { type TemplateEntry } from "@scripts/render";

export function packageJsonTemplate(
	projectName: PackageName,
	packageVersion: PackageVersion,
): TemplateEntry {
	const content = JSON.stringify(
		{
			name: projectName,
			private: true,
			type: "module",
			packageManager: "pnpm@12.3.4",
			devEngines: {
				packageManager: {
					name: "pnpm",
					onFail: "error",
				},
			},
			scripts: {
				prepare: "husky",
				start: "tsx src/infrastructure/http/main.ts",
				"build:sdk": "rolldown --config rolldown.sdk.config.ts",
				"test:types": "tsc -p tsconfig.config.json && tsc -p tsconfig.json",
				"test:lint": "duplojs-oxlint --quiet --config oxlint.config.ts",
			},
			dependencies: {
				"@duplojs/http": packageVersion,
				"@duplojs/lang": packageVersion,
				"@duplojs/server": packageVersion,
			},
			devDependencies: {
				"@duplojs/agents-kit": packageVersion,
				"@duplojs/code-config": packageVersion,
				"@duplojs/tools": packageVersion,
				"@types/node": "24.13.3",
				rolldown: "1.2.7",
				"rolldown-plugin-dts": "0.29.0-beta.2",
				tsx: "4.23.18",
				typescript: "7.1.2",
				husky: "9.1.7",
			},
		},
		null,
		2,
	);

	return {
		content,
		path: DPath.declarePath("package.json"),
	};
}

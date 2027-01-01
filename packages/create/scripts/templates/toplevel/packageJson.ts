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
				start: "tsx src/index.ts",
				"test:types": "tsc -p tsconfig.json",
				"test:lint": "duplojs-oxlint --quiet --config oxlint.config.ts",
			},
			dependencies: {
				"@duplojs/lang": packageVersion,
			},
			devDependencies: {
				"@duplojs/agents-kit": packageVersion,
				"@duplojs/code-config": packageVersion,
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

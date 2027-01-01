import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function tsconfigTemplate(): TemplateEntry {
	const content = JSON.stringify(
		{
			extends: "@duplojs/code-config/tsconfig/base.json",
			include: ["src/**/*.ts", "oxlint.config.ts", "commitlint.config.ts"],
		},
		null,
		2,
	);

	return {
		path: DPath.declarePath("tsconfig.json"),
		content,
	};
}

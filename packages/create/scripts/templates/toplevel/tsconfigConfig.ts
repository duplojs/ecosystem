import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function tsconfigConfigTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("tsconfig.config.json"),
		content: JSON.stringify({
			extends: "@duplojs/code-config/tsconfig/base.json",
			compilerOptions: {
				types: ["node"],
			},
			include: ["commitlint.config.ts", "oxlint.config.ts", "rolldown*.config.ts"],
		}, null, 2),
	};
}

import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function tsconfigApplicationTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("src/business/applications/tsconfig.json"),
		content: JSON.stringify({
			extends: "@duplojs/code-config/tsconfig/base.json",
			compilerOptions: {
				paths: {
					"@domains": ["../domains/index.ts"],
				},
			},
			include: ["**/*.ts"],
		}, null, 2),
	};
}

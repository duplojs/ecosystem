import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function tsconfigInfrastructureTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("tsconfig.json"),
		content: JSON.stringify({
			extends: "@duplojs/code-config/tsconfig/base.json",
			compilerOptions: {
				types: ["node"],
			},
			include: ["src/**/*.ts"],
		}, null, 2),
	};
}

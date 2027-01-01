import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function tsconfigDomainTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("src/business/domains/tsconfig.json"),
		content: JSON.stringify({
			extends: "@duplojs/code-config/tsconfig/base.json",
			include: ["**/*.ts"],
		}, null, 2),
	};
}

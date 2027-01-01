import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function domainsRepositoriesTemplate(): TemplateEntry {
	const content = `export {};
`;

	return {
		path: DPath.declarePath("src/business/domains/repositories/index.ts"),
		content,
	};
}

import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function domainsTypesTemplate(): TemplateEntry {
	const content = `export {};
`;

	return {
		path: DPath.declarePath("src/business/domains/types/index.ts"),
		content,
	};
}

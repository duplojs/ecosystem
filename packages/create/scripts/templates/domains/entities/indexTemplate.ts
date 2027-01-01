import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function domainsEntitiesTemplate(): TemplateEntry {
	const content = `export {};
`;

	return {
		path: DPath.declarePath("src/business/domains/entities/index.ts"),
		content,
	};
}

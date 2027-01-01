import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function domainsRefinementsTemplate(): TemplateEntry {
	const content = `export {};
`;

	return {
		path: DPath.declarePath("src/business/domains/refinements/index.ts"),
		content,
	};
}

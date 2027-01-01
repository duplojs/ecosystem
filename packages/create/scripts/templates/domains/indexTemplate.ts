import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function domainsIndexTemplate(): TemplateEntry {
	const content = `export * from "./aggregates";
export * from "./entities";
export * from "./refinements";
export type * from "./repositories";
export * from "./types";
`;

	return {
		path: DPath.declarePath("src/business/domains/index.ts"),
		content,
	};
}

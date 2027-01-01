import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function businessTemplate(): TemplateEntry {
	const content = `export * from "./applications";
export * from "./domains";
`;

	return {
		path: DPath.declarePath("src/business/index.ts"),
		content,
	};
}

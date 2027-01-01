import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function applicationsIndexTemplate(): TemplateEntry {
	const content = `export * from "./ports";
export * from "./useCases";
`;

	return {
		path: DPath.declarePath("src/business/applications/index.ts"),
		content,
	};
}

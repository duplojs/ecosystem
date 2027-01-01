import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function applicationsPortsTemplate(): TemplateEntry {
	const content = `export {};
`;

	return {
		path: DPath.declarePath("src/business/applications/ports/index.ts"),
		content,
	};
}

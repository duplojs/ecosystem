import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function applicationsUseCasesTemplate(): TemplateEntry {
	const content = `export {};
`;

	return {
		path: DPath.declarePath("src/business/applications/useCases/index.ts"),
		content,
	};
}

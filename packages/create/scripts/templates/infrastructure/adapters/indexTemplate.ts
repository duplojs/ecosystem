import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureAdaptersTemplate(): TemplateEntry {
	const content = `export {};
`;

	return {
		path: DPath.declarePath("src/infrastructure/adapters/index.ts"),
		content,
	};
}

import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureHttpTemplate(): TemplateEntry {
	const content = `export * from "./checkers";
export * from "./routes";
`;

	return {
		path: DPath.declarePath("src/infrastructure/http/index.ts"),
		content,
	};
}

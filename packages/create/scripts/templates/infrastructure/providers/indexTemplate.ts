import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureProvidersTemplate(): TemplateEntry {
	const content = `export * from "./envs";
`;

	return {
		path: DPath.declarePath("src/infrastructure/providers/index.ts"),
		content,
	};
}

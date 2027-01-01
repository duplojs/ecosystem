import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureIndexTemplate(): TemplateEntry {
	const content = `export * from "./adapters";
export * from "./commands";
export * from "./providers";
export * from "./useCases";
export * from "./http";
`;

	return {
		path: DPath.declarePath("src/infrastructure/index.ts"),
		content,
	};
}

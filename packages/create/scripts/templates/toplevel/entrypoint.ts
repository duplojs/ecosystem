import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function entrypointTemplate(): TemplateEntry {
	const content = `export * from "./business";
export * from "./infrastructure";
`;

	return {
		path: DPath.declarePath("src/index.ts"),
		content,
	};
}

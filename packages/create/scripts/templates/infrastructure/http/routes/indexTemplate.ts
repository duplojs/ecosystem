import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureHttpRoutesTemplate(): TemplateEntry {
	const content = `import "./health";
`;

	return {
		path: DPath.declarePath("src/infrastructure/http/routes/index.ts"),
		content,
	};
}

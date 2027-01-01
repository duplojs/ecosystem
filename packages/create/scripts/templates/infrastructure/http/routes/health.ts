import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureHttpHealthTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("src/infrastructure/http/routes/health.ts"),
		content: `import { useRouteBuilder } from "@duplojs/http";

useRouteBuilder("GET", "/health")
	.handler((floor, { response }) => response.ok("health", "OK"));
`,
	};
}

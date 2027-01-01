import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureHttpMainTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("src/infrastructure/http/main.ts"),
		content: `import { createHub, routeStore } from "@duplojs/http";
import { createHttpServer } from "@duplojs/http/node";
import "./routes";

const hub = createHub({ environment: "DEV" })
	.register(routeStore.getAll());

const server = await createHttpServer(hub, {
	host: "localhost",
	port: 3000,
});
`,
	};
}

import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureHttpMainTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("src/infrastructure/http/main.ts"),
		content: `import { createHub, routeStore } from "@duplojs/http";
import { createHttpServer } from "@duplojs/http/node";
import { environment } from "@providers";
import "./routes";

const hub = createHub({ environment: environment.ENVIRONMENT })
	.register(routeStore.getAll());

const server = await createHttpServer(hub, {
	host: environment.HOST,
	port: environment.PORT,
});
`,
	};
}

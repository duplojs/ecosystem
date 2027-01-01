import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureHttpMainTemplate", () => {
	it("initializes the hub and server in the HTTP main without exports", () => {
		const result = DCreateTemplates.infrastructureHttpMainTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/http/main.ts",
			content: "import { createHub, routeStore } from \"@duplojs/http\";\nimport { createHttpServer } from \"@duplojs/http/node\";\nimport { environment } from \"@providers\";\nimport \"./routes\";\n\nconst hub = createHub({ environment: environment.ENVIRONMENT })\n\t.register(routeStore.getAll());\n\nconst server = await createHttpServer(hub, {\n\thost: environment.HOST,\n\tport: environment.PORT,\n});\n",
		});
	});
});

import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureHttpMainTemplate", () => {
	it("initializes the hub and server in the HTTP main without exports", () => {
		const result = DCreateTemplates.infrastructureHttpMainTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/http/main.ts",
			content: "import * as DCommon from \"@duplojs/lang/common\";\nimport * as DPrinter from \"@duplojs/lang/printer\";\nimport { createHub, routeStore } from \"@duplojs/http\";\nimport { createHttpServer } from \"@duplojs/http/node\";\nimport { environment } from \"@providers\";\nimport \"./routes\";\n\nconst hub = createHub({ environment: environment.ENVIRONMENT })\n\t.register(routeStore.getAll());\n\nawait createHttpServer(hub, {\n\thost: environment.HOST,\n\tport: environment.PORT,\n});\n\nDCommon.pipe(\n\t[\n\t\t\"\",\n\t\t\"Server is Ready !\",\n\t\t\"\",\n\t\t\"Test on http://localhost:1506/health\",\n\t\t\"\",\n\t],\n\tDPrinter.renderParagraph({}),\n\tDCommon.print,\n);\n",
		});
	});
});

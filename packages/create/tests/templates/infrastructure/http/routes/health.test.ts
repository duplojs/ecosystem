import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureHttpHealthTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureHttpHealthTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/http/routes/health.ts",
			content: "import { useRouteBuilder } from \"@duplojs/http\";\n\nuseRouteBuilder(\"GET\", \"/health\")\n\t.handler((floor, { response }) => response.ok(\"health\", \"OK\"));\n",
		});
	});
});

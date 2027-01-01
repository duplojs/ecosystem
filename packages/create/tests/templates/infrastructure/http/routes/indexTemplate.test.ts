import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureHttpRoutesTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureHttpRoutesTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/http/routes/index.ts",
			content: "import \"./health\";\n",
		});
	});
});

import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureHttpTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureHttpTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/http/index.ts",
			content: "export * from \"./checkers\";\nexport * from \"./routes\";\n",
		});
	});
});

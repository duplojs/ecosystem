import * as DCreateTemplates from "@scripts/templates";

describe("applicationsIndexTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.applicationsIndexTemplate();

		expect(result).toStrictEqual({
			path: "src/business/applications/index.ts",
			content: "export * from \"./ports\";\nexport * from \"./useCases\";\n",
		});
	});
});

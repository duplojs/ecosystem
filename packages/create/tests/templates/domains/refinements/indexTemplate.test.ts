import * as DCreateTemplates from "@scripts/templates";

describe("domainsRefinementsTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.domainsRefinementsTemplate();

		expect(result).toStrictEqual({
			path: "src/business/domains/refinements/index.ts",
			content: "export {};\n",
		});
	});
});

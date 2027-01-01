import * as DCreateTemplates from "@scripts/templates";

describe("domainsRepositoriesTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.domainsRepositoriesTemplate();

		expect(result).toStrictEqual({
			path: "src/business/domains/repositories/index.ts",
			content: "export {};\n",
		});
	});
});

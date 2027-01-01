import * as DCreateTemplates from "@scripts/templates";

describe("domainsEntitiesTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.domainsEntitiesTemplate();

		expect(result).toStrictEqual({
			path: "src/business/domains/entities/index.ts",
			content: "export {};\n",
		});
	});
});

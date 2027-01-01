import * as DCreateTemplates from "@scripts/templates";

describe("domainsTypesTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.domainsTypesTemplate();

		expect(result).toStrictEqual({
			path: "src/business/domains/types/index.ts",
			content: "export {};\n",
		});
	});
});

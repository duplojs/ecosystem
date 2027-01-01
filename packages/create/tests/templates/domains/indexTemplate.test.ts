import * as DCreateTemplates from "@scripts/templates";

describe("domainsIndexTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.domainsIndexTemplate();

		expect(result).toStrictEqual({
			path: "src/business/domains/index.ts",
			content: "export * from \"./aggregates\";\nexport * from \"./entities\";\nexport * from \"./refinements\";\nexport type * from \"./repositories\";\nexport * from \"./types\";\n",
		});
	});
});

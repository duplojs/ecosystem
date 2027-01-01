import * as DCreateTemplates from "@scripts/templates";

describe("domainsAggregatesTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.domainsAggregatesTemplate();

		expect(result).toStrictEqual({
			path: "src/business/domains/aggregates/index.ts",
			content: "export {};\n",
		});
	});
});

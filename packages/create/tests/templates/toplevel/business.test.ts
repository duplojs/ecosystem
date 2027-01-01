import * as DCreateTemplates from "@scripts/templates";

describe("businessTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.businessTemplate();

		expect(result).toStrictEqual({
			path: "src/business/index.ts",
			content: "export * from \"./applications\";\nexport * from \"./domains\";\n",
		});
	});
});

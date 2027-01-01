import * as DCreateTemplates from "@scripts/templates";

describe("applicationsUseCasesTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.applicationsUseCasesTemplate();

		expect(result).toStrictEqual({
			path: "src/business/applications/useCases/index.ts",
			content: "export {};\n",
		});
	});
});

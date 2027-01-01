import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureUseCasesTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureUseCasesTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/useCases/index.ts",
			content: "export {};\n",
		});
	});
});

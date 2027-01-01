import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureUseCasesTemplate", () => {
	it("resolves all application use cases with the exported infrastructure adapters", () => {
		const result = DCreateTemplates.infrastructureUseCasesTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/useCases/index.ts",
			content: "import * as DInvocation from \"@duplojs/lang/invocation\";\nimport * as UseCases from \"@applications/useCases\";\nimport * as Adapters from \"@adapters\";\n\nexport const useCases = DInvocation.resolveReaders(\n\tUseCases,\n\tAdapters,\n);\n",
		});
	});
});

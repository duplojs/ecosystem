import * as DCreateTemplates from "@scripts/templates";

describe("oxlintTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.oxlintTemplate();

		expect(result).toStrictEqual({
			path: "oxlint.config.ts",
			content: "import { engineConfig, createOxlintOverride, oxlint } from \"@duplojs/code-config/oxlint\";\n\nexport default oxlint.defineConfig({\n\textends: [engineConfig],\n\toverrides: [\n\t\tcreateOxlintOverride({\n\t\t\tfiles: [\"**/*.ts\"],\n\t\t}),\n\t],\n\tignorePatterns: [\"node_modules/**\", \"dist/**\"],\n});\n",
		});
	});
});

import * as DCreateTemplates from "@scripts/templates";

describe("commitlintTemplate", () => {
	it("uses the shared DuploJS commit conventions", () => {
		const result = DCreateTemplates.commitlintTemplate();

		expect(result).toStrictEqual({
			path: "commitlint.config.ts",
			content: "import * as DCommitlint from \"@duplojs/code-config/commitlint\";\n\nexport default DCommitlint.config;\n",
		});
	});
});

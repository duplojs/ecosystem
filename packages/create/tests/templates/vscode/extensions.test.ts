import * as DCreateTemplates from "@scripts/templates";

describe("vscodeExtensionsTemplate", () => {
	it("recommends the extensions needed for linting and TypeScript 7", () => {
		const result = DCreateTemplates.vscodeExtensionsTemplate();

		expect(result.path).toBe(".vscode/extensions.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			recommendations: ["oxc.oxc-vscode", "TypeScriptTeam.native-preview"],
		});
	});
});

import * as DCreateTemplates from "@scripts/templates";

describe("vscodeSettingsTemplate", () => {
	it("uses the generated project's TypeScript and Oxlint without competing formatters", () => {
		const result = DCreateTemplates.vscodeSettingsTemplate();

		expect(result.path).toBe(".vscode/settings.json");
		expect(JSON.parse(result.content)).toMatchObject({
			"js/ts.experimental.useTsgo": true,
			"js/ts.tsdk.path": "./node_modules/typescript",
			"js/ts.format.enabled": false,
			"js/ts.updateImportsOnFileMove.enabled": "prompt",
			"editor.formatOnSave": false,
			"editor.codeActionsOnSave": {
				"source.fixAll.oxc": "always",
			},
			"oxc.enable.oxlint": true,
			"oxc.enable.oxfmt": false,
			"oxc.path.oxlint": "./node_modules/.bin/duplojs-oxlint",
			"oxc.configPath": "oxlint.config.ts",
			"prettier.enable": false,
		});
	});

	it("matches TypeScript indentation while keeping JSON and YAML space-indented", () => {
		const result = DCreateTemplates.vscodeSettingsTemplate();

		expect(JSON.parse(result.content)).toMatchObject({
			"editor.tabSize": 4,
			"editor.insertSpaces": false,
			"editor.detectIndentation": false,
			"[yaml]": {
				"editor.tabSize": 2,
				"editor.insertSpaces": true,
			},
			"[json]": {
				"editor.tabSize": 2,
				"editor.insertSpaces": true,
			},
			"[jsonc]": {
				"editor.tabSize": 2,
				"editor.insertSpaces": true,
			},
		});
	});
});

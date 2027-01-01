import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function vscodeSettingsTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath(".vscode/settings.json"),
		content: JSON.stringify({
			"editor.tabSize": 4,
			"editor.insertSpaces": false,
			"editor.detectIndentation": false,
			"editor.formatOnSave": false,
			"editor.codeActionsOnSave": {
				"source.fixAll.oxc": "always",
			},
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
			"js/ts.experimental.useTsgo": true,
			"js/ts.tsdk.path": "./node_modules/typescript",
			"js/ts.format.enabled": false,
			"js/ts.updateImportsOnFileMove.enabled": "prompt",
			"oxc.enable.oxlint": true,
			"oxc.enable.oxfmt": false,
			"oxc.path.oxlint": "./node_modules/.bin/duplojs-oxlint",
			"oxc.configPath": "oxlint.config.ts",
			"prettier.enable": false,
		}, null, 2),
	};
}

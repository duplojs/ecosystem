import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function vscodeExtensionsTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath(".vscode/extensions.json"),
		content: JSON.stringify({
			recommendations: ["oxc.oxc-vscode", "TypeScriptTeam.native-preview"],
		}, null, 2),
	};
}

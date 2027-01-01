import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function commitlintTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("commitlint.config.ts"),
		content: `import * as DCommitlint from "@duplojs/code-config/commitlint";

export default DCommitlint.config;
`,
	};
}

import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function commitMsgTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath(".husky/commit-msg"),
		content: `#!/usr/bin/env sh
pnpm exec duplojs-commitlint --edit "$1"
`,
	};
}

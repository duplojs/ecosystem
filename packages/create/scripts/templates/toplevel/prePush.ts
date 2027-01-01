import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function prePushTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath(".husky/pre-push"),
		content: `#!/usr/bin/env sh

pnpm test:types
pnpm test:lint
`,
	};
}

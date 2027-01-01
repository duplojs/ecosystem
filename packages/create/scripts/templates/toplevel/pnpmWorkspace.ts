import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function pnpmWorkspaceTemplate(): TemplateEntry {
	return {
		content: "nodeLinker: hoisted\nallowBuilds:\n  esbuild: true\n",
		path: DPath.declarePath("pnpm-workspace.yaml"),
	};
}

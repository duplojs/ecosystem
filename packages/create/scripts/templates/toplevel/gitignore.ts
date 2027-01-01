import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function gitignoreTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath(".gitignore"),
		content: "node_modules/\ndist/\n.env.local\n",
	};
}

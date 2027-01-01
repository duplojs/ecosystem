import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function envTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath(".env"),
		content: "HOST=localhost\nPORT=1506\nENVIRONMENT=DEV\n",
	};
}

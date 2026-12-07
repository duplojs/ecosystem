import type { Request } from "@core/request";
import type { Response } from "@core/response";
import * as DArray from "@duplojs/lang/array";
import * as DString from "@duplojs/lang/string";

const originRegex = /(^|,) *origin *(?=,|$)/i;

export const varyFunction = {
	default() {
		return (request: Request, response: Response) => {
			if (response.headerInclude("vary", "*")) {
				response.setHeader("vary", "*");
			} else if (!DArray.some(
				DArray.coalescing(response.headers?.vary ?? []),
				(value) => DString.test(value, originRegex),
			)) {
				response.appendHeader("vary", "Origin");
			}
		};
	},
};

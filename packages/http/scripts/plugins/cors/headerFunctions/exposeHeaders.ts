import type { Request } from "@core/request";
import type { Response } from "@core/response";

export const exposeHeadersFunction = {
	default(exposeHeaders: string | readonly string[]) {
		return (request: Request, response: Response) => {
			response.appendHeader("access-control-expose-headers", exposeHeaders);
		};
	},
};

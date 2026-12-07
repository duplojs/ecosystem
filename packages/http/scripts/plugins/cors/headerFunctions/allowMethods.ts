import type { Request } from "@core/request";
import type { Response } from "@core/response";

export const allowMethodsFunction = {
	default(methods: string | readonly string[]) {
		return (request: Request, response: Response) => {
			response.appendHeader("access-control-allow-methods", methods);
		};
	},

	isBool(allowMethods: Record<string, string | readonly string[]>) {
		return (request: Request, response: Response) => {
			const methods = allowMethods[request.path];
			if (methods !== undefined) {
				response.appendHeader("access-control-allow-methods", methods);
			}
		};
	},
};

import { Response } from "@core/response";
import { exposeHeadersFunction } from "@plugin-cors/headerFunctions";

describe("exposeHeadersFunction", () => {
	it("set expose headers header", () => {
		const response = new Response("204", "cors", undefined);

		exposeHeadersFunction.default("Authorization,ETag")(undefined as never, response);

		expect(response.headers!["access-control-expose-headers"]).toStrictEqual("Authorization,ETag");
	});

	it("appends arrays while preserving existing headers and avoiding duplicates", () => {
		const response = new Response("204", "cors", undefined)
			.setHeader("access-control-expose-headers", ["existing", "Authorization, ETag"]);

		exposeHeadersFunction.default(["ETag", "X-Test"])(undefined as never, response);

		expect(response.headers?.["access-control-expose-headers"]).toStrictEqual(["existing, X-Test", "Authorization, ETag"]);
	});
});

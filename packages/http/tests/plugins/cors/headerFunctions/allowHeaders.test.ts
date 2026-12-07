import { Response } from "@core/response";
import { allowHeadersFunction } from "@plugin-cors/headerFunctions";

describe("allowHeadersFunction", () => {
	it("expect good", () => {
		const response = new Response("204", "cors", undefined);

		allowHeadersFunction.default("Authorization,ETag")(undefined as never, response);

		expect(response.headers!["access-control-allow-headers"]).toStrictEqual("Authorization,ETag");
	});

	it("accepts arrays and appends without discarding existing header elements", () => {
		const response = new Response("204", "cors", undefined)
			.setHeader("access-control-allow-headers", ["existing", "Authorization, ETag"]);

		allowHeadersFunction.default(["Authorization", "X-Test"])(undefined as never, response);

		expect(response.headers?.["access-control-allow-headers"]).toStrictEqual(["existing, X-Test", "Authorization, ETag"]);
	});
});

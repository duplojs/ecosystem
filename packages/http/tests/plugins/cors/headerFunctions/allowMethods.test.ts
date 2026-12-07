import { Response } from "@core/response";
import { allowMethodsFunction } from "@plugin-cors/headerFunctions";
import { type RequestInitializationData, Request } from "@core";
import { createBodyReader } from "@test-utils/bodyReader";

function createTestRequest(
	input: Partial<RequestInitializationData> = {},
) {
	return new Request({
		method: "OPTIONS",
		headers: {},
		url: "https://example.com/test",
		host: "example.com",
		origin: "https://example.com",
		matchedPath: null,
		params: {},
		path: "/test",
		query: {},
		bodyReader: createBodyReader(),
		...input,
	});
}

function createTestResponse() {
	return new Response("204", "cors", undefined);
}

describe("allowMethodsFunction", () => {
	it("sets the allow methods header with the default value", () => {
		const response = createTestResponse();

		allowMethodsFunction.default("GET,POST")(createTestRequest(), response);

		expect(response.headers!["access-control-allow-methods"]).toStrictEqual("GET,POST");
	});

	it("sets the allow methods header from the request path when matchedPath is set", () => {
		const response = createTestResponse();

		allowMethodsFunction.isBool({
			"/test": "GET,POST,PUT",
		})(createTestRequest(), response);

		expect(response.headers!["access-control-allow-methods"]).toStrictEqual("GET,POST,PUT");
	});

	it("appends array methods while retaining preexisting methods", () => {
		const response = createTestResponse().setHeader("access-control-allow-methods", ["GET", "POST"]);

		allowMethodsFunction.default(["POST", "PUT"])(createTestRequest(), response);

		expect(response.headers?.["access-control-allow-methods"]).toStrictEqual(["GET, PUT", "POST"]);
	});

	it("accepts per-path arrays and leaves unmatched headers unchanged", () => {
		const response = createTestResponse().setHeader("access-control-allow-methods", "GET");
		const apply = allowMethodsFunction.isBool({ "/test": ["GET", "POST"] });

		apply(createTestRequest({ path: "/missing" }), response);
		expect(response.headers?.["access-control-allow-methods"]).toBe("GET");
		apply(createTestRequest(), response);
		expect(response.headers?.["access-control-allow-methods"]).toBe("GET, POST");
	});
});

import { Response } from "@core/response";
import { varyFunction } from "@plugin-cors/headerFunctions";

describe("varyFunction", () => {
	it("basic usage", () => {
		const response = new Response("204", "cors", undefined);

		varyFunction.default()({ origin: "https://basic.example.com" } as never, response);

		expect(response.headers!.vary).toStrictEqual("Origin");
	});

	it("keeps each response vary independent for the same origin", () => {
		const vary = varyFunction.default();
		const firstResponse = new Response("204", "cors", undefined)
			.setHeader("vary", "Accept-Encoding");
		const secondResponse = new Response("204", "cors", undefined)
			.setHeader("vary", "X-Test");

		vary({ origin: "https://cache.example.com" } as never, firstResponse);
		vary({ origin: "https://cache.example.com" } as never, secondResponse);

		expect(firstResponse.headers!.vary).toStrictEqual("Accept-Encoding, Origin");
		expect(secondResponse.headers!.vary).toStrictEqual("X-Test, Origin");
	});

	it("with array vary", () => {
		const response = new Response("204", "cors", undefined)
			.setHeader("vary", ["Accept-Encoding", "Accept-Language"]);

		varyFunction.default()({ origin: "https://array.example.com" } as never, response);

		expect(response.headers!.vary).toStrictEqual(["Accept-Encoding, Origin", "Accept-Language"]);
	});

	it("keeps star vary header", () => {
		const response = new Response("204", "cors", undefined)
			.setHeader("vary", "Accept-Encoding, *");

		varyFunction.default()({ origin: "https://star.example.com" } as never, response);

		expect(response.headers!.vary).toStrictEqual("*");
	});

	it("not duplicate", () => {
		const response = new Response("204", "cors", undefined)
			.setHeader("vary", "Accept-Encoding, Origin");

		varyFunction.default()({ origin: "https://origin.example.com" } as never, response);

		expect(response.headers!.vary).toStrictEqual("Accept-Encoding, Origin");
	});

	it.each([
		{
			input: ["Accept-Encoding", "oRiGiN, Accept"],
			expected: ["Accept-Encoding", "oRiGiN, Accept"],
		},
		{
			input: ["Accept", "*"],
			expected: "*",
		},
		{
			input: [],
			expected: ["Origin"],
		},
		{
			input: "X-Origin",
			expected: "X-Origin, Origin",
		},
	])("handles complete Origin and wildcard values in $input", ({ input, expected }) => {
		const response = new Response("204", "cors", undefined).setHeader("vary", input);

		varyFunction.default()({ origin: "https://example.com" } as never, response);

		expect(response.headers?.vary).toStrictEqual(expected);
	});
});

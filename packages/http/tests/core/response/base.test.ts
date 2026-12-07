import { createKind, Response } from "@core";
import * as DKind from "@duplojs/lang/kind";

describe("response", () => {
	it("construct", () => {
		expect({
			...new Response(
				"100",
				"My Information",
				{ my: "body" },
			),
		}).toStrictEqual({
			"@duplojs/lang/kind/@DuplojsHttpCore/response": null,
			code: "100",
			information: "My Information",
			body: { my: "body" },
			headers: undefined,
		});
	});

	it("multi instance", () => {
		class CloneResponse extends DKind.parentClass(
			createKind("response"),
			Response,
		) {}

		expect((new CloneResponse({}, "100", "", undefined)) instanceof Response).toBe(true);
		expect((new Response("200", "OK", null)) instanceof CloneResponse).toBe(true);
	});

	it("setHeader", () => {
		expect(
			new Response("200", "test", undefined)
				.setHeader("test", "ok")
				.setHeader("test", "oo")
				.setHeader("test", undefined)
				.headers,
		).toStrictEqual({
			test: "oo",
		});
	});

	it("setHeaders", () => {
		expect(
			new Response("200", "test", undefined)
				.setHeaders({ test: "oo" })
				.setHeaders({ test: undefined })
				.headers,
		).toStrictEqual({
			test: "oo",
		});
	});

	it("deleteHeader with headers", () => {
		expect(
			new Response("200", "test", undefined)
				.setHeader("keep", "ok")
				.setHeader("remove", "oo")
				.deleteHeader("remove")
				.headers,
		).toStrictEqual({
			keep: "ok",
		});
	});

	it("deleteHeader without headers", () => {
		expect(
			new Response("200", "test", undefined)
				.deleteHeader("remove")
				.headers,
		).toBeUndefined();
	});

	it.each<[header: string | string[] | undefined, value: string, expected: boolean]>([
		[undefined, "a", false],
		["", "a", false],
		["alpha", "a", false],
		["prefix-a, a-suffix", "a", false],
		["a", "a", true],
		[" b, \ta \t, c ", "a", true],
		[[], "a", false],
		[["b", " c, a ", "d"], "a", true],
		[["alpha", "beta"], "a", false],
		["x, a.b+[c](d)?^$|\\, y", "a.b+[c](d)?^$|\\", true],
		["aXb", "a.b", false],
	])("headerInclude matches complete escaped values: %s / %s", (header, value, expected) => {
		const response = new Response("200", "test", undefined).setHeader("test", header);

		expect(response.headerInclude("test", value)).toBe(expected);
	});

	it("headerInclude returns false before headers have been created", () => {
		expect(new Response("200", "test", undefined).headerInclude("test", "a")).toBe(false);
	});

	it.each<[
		header: string | string[] | undefined,
		addition: string | readonly string[],
		expected: string | string[] | undefined,
	]>([
		[undefined, "a", "a"],
		["", "a", "a"],
		["a", "b", "a, b"],
		["alpha", "a", "alpha, a"],
		[" a , b ", "a", " a , b "],
		[["a", "b"], "c", ["a, c", "b"]],
		[["", "b"], "c", ["c", "b"]],
		[[], "c", ["c"]],
		[["a", "b, c"], "c", ["a", "b, c"]],
		[["a", "b"], ["b", "c", "c", "d"], ["a, c, d", "b"]],
		["a.b", "a.b", "a.b"],
		[undefined, [], undefined],
	])("appendHeader preserves existing elements and avoids complete duplicates: %s + %s", (header, addition, expected) => {
		const response = new Response("200", "test", undefined).setHeader("test", header);
		const result = response.appendHeader("test", addition);

		expect(result).toBe(response);
		expect(response.headers?.test).toStrictEqual(expected);
	});

	it("uses the same generic append behavior for set-cookie", () => {
		const response = new Response("200", "test", undefined)
			.setHeader("set-cookie", ["a=1", "b=2"])
			.setHeader("unrelated", "keep")
			.appendHeader("set-cookie", "c=3");

		expect(response.headers).toStrictEqual({
			"set-cookie": ["a=1, c=3", "b=2"],
			unrelated: "keep",
		});
	});
});

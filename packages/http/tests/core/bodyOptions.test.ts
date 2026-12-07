import { bodyOptionsHeaderKey, jsonCodecsBodyOption, jsonCodecsBodyOptionRegExp, Response } from "@core";
import * as DString from "@duplojs/lang/string";

describe("JSON codecs body option", () => {
	it.each<[input: string, expected: boolean]>([
		["json-codecs", true],
		[" \tjson-codecs \t", true],
		["advanced, json-codecs", true],
		["json-codecs, custom", true],
		["advanced, \tjson-codecs \t, custom", true],
		["", false],
		["json-codecs-v2", false],
		["prefix-json-codecs", false],
		["json-codec", false],
		["json-codecs extra", false],
		["json-codecs;version=2", false],
		["\"json-codecs\"", false],
		["JSON-CODECS", false],
		["advanced, json-codecs-v2, custom", false],
	])("recognizes complete values consistently with response headers: %s", (input, expected) => {
		const response = new Response("200", "test", undefined).setHeader(bodyOptionsHeaderKey, input);

		expect(DString.test(input, jsonCodecsBodyOptionRegExp)).toBe(expected);
		expect(response.headerInclude(bodyOptionsHeaderKey, jsonCodecsBodyOption)).toBe(expected);
	});
});

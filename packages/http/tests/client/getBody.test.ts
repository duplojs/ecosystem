import { defaultJsonCodecs } from "@core";
import { getBody } from "@client";

describe("getBody", () => {
	const encodedBody = defaultJsonCodecs.jsonStringify({ value: 42n });
	const standardBody = JSON.parse(encodedBody);

	it.each<[options: string, expectedBody: unknown, expectedCodecCalls: number]>([
		["json-codecs", { value: 42n }, 1],
		[" \tjson-codecs \t", { value: 42n }, 1],
		["advanced, json-codecs, custom", { value: 42n }, 1],
		["json-codecs-v2", standardBody, 0],
		["prefix-json-codecs", standardBody, 0],
		["json-codecs extra", standardBody, 0],
		["JSON-CODECS", standardBody, 0],
		["custom, json-codecs-v2, advanced", standardBody, 0],
	])("selects the JSON parser from complete body options: %s", async(options, expectedBody, expectedCodecCalls) => {
		const jsonParse = vi.fn(defaultJsonCodecs.jsonParse);
		const response = new Response(encodedBody, {
			headers: {
				"content-type": "application/json",
				"x-duplojs-body-options": options,
			},
		});

		const result = await getBody(response, {
			...defaultJsonCodecs,
			jsonParse,
		});

		expect(result).toStrictEqual(expectedBody);
		expect(jsonParse).toHaveBeenCalledTimes(expectedCodecCalls);
	});

	it("returns undefined when content-type is missing", async() => {
		const response = {
			headers: new Headers(),
		} as Response;

		await expect(getBody(response, defaultJsonCodecs)).resolves.toBeUndefined();
	});

	it("parses json when content-type includes json", async() => {
		const json = vi.fn().mockResolvedValue({ ok: true });
		const response = {
			headers: new Headers({ "content-type": "application/json; charset=utf-8" }),
			json,
		} as unknown as Response;

		await expect(getBody(response, defaultJsonCodecs)).resolves.toStrictEqual({ ok: true });
		expect(json).toHaveBeenCalledTimes(1);
	});

	it("parses text when content-type includes text", async() => {
		const text = vi.fn().mockResolvedValue("hello");
		const response = {
			headers: new Headers({ "content-type": "text/plain" }),
			text,
		} as unknown as Response;

		await expect(getBody(response, defaultJsonCodecs)).resolves.toBe("hello");
		expect(text).toHaveBeenCalledTimes(1);
	});

	it("returns undefined for unsupported content-types", async() => {
		const response = {
			headers: new Headers({ "content-type": "application/octet-stream" }),
		} as unknown as Response;

		await expect(getBody(response, defaultJsonCodecs)).resolves.toBe(undefined);
	});

	it.each([
		{
			contentType: "text/plain",
			disposition: "attachment; filename=\"download.txt\"",
		},
		{
			contentType: "application/json",
			disposition: "attachment; filename=\"download.json\"",
		},
		{
			contentType: "application/octet-stream",
			disposition: "attachment; filename=\"download.bin\"",
		},
		{
			contentType: "text/plain",
			disposition: "attachment",
		},
		{
			contentType: "text/plain",
			disposition: "ATTACHMENT; filename=\"download.txt\"",
		},
		{
			contentType: "text/plain",
			disposition: "attachment ; filename=\"download.txt\"",
		},
	])("preserves the raw body for $contentType with $disposition", async({ contentType, disposition }) => {
		const response = new Response("download contents", {
			headers: {
				"content-type": contentType,
				"content-disposition": disposition,
			},
		});

		await expect(getBody(response, defaultJsonCodecs)).resolves.toBeUndefined();
		expect(response.bodyUsed).toBe(false);
		await expect(response.text()).resolves.toBe("download contents");
	});

	it("reads inline text even when its filename contains attachment", async() => {
		const response = new Response("inline contents", {
			headers: {
				"content-type": "text/plain",
				"content-disposition": "inline; filename=\"attachment.txt\"",
			},
		});

		await expect(getBody(response, defaultJsonCodecs)).resolves.toBe("inline contents");
		expect(response.bodyUsed).toBe(true);
	});

	it("selects codecs from the response marker even without a request capability", async() => {
		const response = new Response(defaultJsonCodecs.jsonStringify({ value: 42n }), {
			headers: {
				"content-type": "application/problem+json",
				"x-duplojs-body-options": "json-codecs",
			},
		});

		await expect(getBody(response, defaultJsonCodecs)).resolves.toStrictEqual({ value: 42n });
	});

	it("keeps standard JSON values when the response does not select codecs", async() => {
		const response = new Response(encodedBody, { headers: { "content-type": "application/json" } });

		await expect(getBody(response, defaultJsonCodecs)).resolves.toStrictEqual(standardBody);
	});

	it("does not run JSON codecs on text or attachments even with a marker", async() => {
		const text = new Response("plain", { headers: {
			"content-type": "text/plain",
			"x-duplojs-body-options": "json-codecs",
		} });
		const attachment = new Response("file", { headers: {
			"content-type": "application/json",
			"content-disposition": "attachment",
			"x-duplojs-body-options": "json-codecs",
		} });

		await expect(getBody(text, defaultJsonCodecs)).resolves.toBe("plain");
		await expect(getBody(attachment, defaultJsonCodecs)).resolves.toBeUndefined();
		expect(attachment.bodyUsed).toBe(false);
	});

	it.each([
		{
			options: "",
			body: "{invalid}",
		},
		{
			options: "json-codecs",
			body: "{invalid}",
		},
	])("propagates invalid JSON with body options $options", async({ options, body }) => {
		const response = new Response(body, { headers: {
			"content-type": "application/json",
			"x-duplojs-body-options": options,
		} });

		await expect(getBody(response, defaultJsonCodecs)).rejects.toBeInstanceOf(SyntaxError);
	});
});

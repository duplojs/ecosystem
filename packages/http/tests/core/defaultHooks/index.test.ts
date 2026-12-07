import { exitHookFunction, nextHookFunction, createHub, HookResponse, type HttpServerParams, initDefaultHook, PredictedResponse, Response, ServerSentEventsPredictedResponse, StreamPredictedResponse, StreamTextPredictedResponse } from "@core";
import * as DPath from "@duplojs/lang/path";
import * as DSFile from "@duplojs/server/file";
import { createTestRequest } from "@test-utils/createTestRequest";

describe("defaultHook", () => {
	const defaultHook = initDefaultHook(
		createHub({ environment: "DEV" }),
		{
			fromHookHeaderKey: "from-hook",
			informationHeaderKey: "information",
			predictedHeaderKey: "predicted",
		} as HttpServerParams,
	);
	const codecRequest = createTestRequest({ headers: { "x-duplojs-response-json-codecs": "1" } });
	const hookContext = {
		request: createTestRequest(),
		next: nextHookFunction,
		exit: exitHookFunction,
	};

	it("beforeSendResponse set information et predicted headers", () => {
		const response = new PredictedResponse("100", "superInfo", undefined);
		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});
		expect(response.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
		});
	});

	it("beforeSendResponse send string", () => {
		const response = new PredictedResponse("100", "superInfo", "superBody");
		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});
		expect(response.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-type": "text/plain; charset=utf-8",
		});
	});

	it("beforeSendResponse send error", () => {
		const response = new PredictedResponse("100", "superInfo", new Error("super error"));
		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});
		expect(response.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-type": "text/plain; charset=utf-8",
		});
	});

	it("beforeSendResponse send html file", () => {
		const response = new PredictedResponse("100", "superInfo", DSFile.createFileInterface(DPath.declareSegment("test.html")));

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-disposition": "attachment; filename=\"test.html\"",
			"content-type": "text/html",
		});
	});

	it("beforeSendResponse send unknown file", () => {
		const response = new PredictedResponse("100", "superInfo", DSFile.createFileInterface(DPath.declareSegment("test")));

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-disposition": "attachment; filename=\"test\"",
			"content-type": "application/octet-stream",
		});
	});

	it("beforeSendResponse send file with unknown name", () => {
		const response = new PredictedResponse("100", "superInfo", DSFile.createFileInterface(DPath.declarePath("/")));

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-disposition": "attachment;",
			"content-type": "application/octet-stream",
		});
	});

	it("beforeSendResponse expect application/json content-type", () => {
		const responseNull = new PredictedResponse("100", "superInfo", null);
		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: responseNull,
		});
		expect(responseNull.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-type": "application/json; charset=utf-8",
			vary: "x-duplojs-response-json-codecs",
		});

		const responseObject = new PredictedResponse("100", "superInfo", {});
		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: responseObject,
		});
		expect(responseObject.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-type": "application/json; charset=utf-8",
			vary: "x-duplojs-response-json-codecs",
		});

		const responseBoolean = new PredictedResponse("100", "superInfo", true);
		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: responseBoolean,
		});
		expect(responseBoolean.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-type": "application/json; charset=utf-8",
			vary: "x-duplojs-response-json-codecs",
		});

		const responseNumber = new PredictedResponse("100", "superInfo", 10);
		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: responseNumber,
		});
		expect(responseNumber.headers).toStrictEqual({
			information: "superInfo",
			predicted: "1",
			"content-type": "application/json; charset=utf-8",
			vary: "x-duplojs-response-json-codecs",
		});
	});

	it("beforeSendResponse send HookResponse", () => {
		const response = new HookResponse("afterSendResponse", "100", "superInfo", null);

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers).toStrictEqual({
			information: "superInfo",
			"content-type": "application/json; charset=utf-8",
			vary: "x-duplojs-response-json-codecs",
			"from-hook": "afterSendResponse",
		});
	});

	it("beforeSendResponse not redefine content-type", () => {
		const response = new Response("100", "superInfo", null).setHeader("content-type", "test");

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers).toStrictEqual({
			information: "superInfo",
			"content-type": "test",
		});
	});

	it("beforeSendResponse ServerSentEventsPredictedResponse", () => {
		const response = new ServerSentEventsPredictedResponse("200", "test", () => undefined);

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers).toStrictEqual({
			"cache-control": "no-store",
			connection: "keep-alive",
			"content-type": "text/event-stream",
			information: "test",
			predicted: "1",
			"transfer-encoding": "chunked",
		});
	});

	it("beforeSendResponse StreamPredictedResponse", () => {
		const response = new StreamPredictedResponse("200", "test", () => undefined);

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers).toStrictEqual({
			information: "test",
			predicted: "1",
			"transfer-encoding": "chunked",
			"content-type": "application/octet-stream",
			"x-duplojs-body-options": "stream",
		});
	});

	it("beforeSendResponse StreamTextPredictedResponse", () => {
		const response = new StreamTextPredictedResponse("200", "test", () => undefined);

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers).toStrictEqual({
			"content-type": "text/plain; charset=utf-8",
			information: "test",
			predicted: "1",
			"transfer-encoding": "chunked",
			"x-duplojs-body-options": "stream",
		});
	});

	it.each<[body: unknown, requestHeaders: Record<string, string>, expectedOptions: string | undefined]>([
		[{}, {}, undefined],
		[null, {}, undefined],
		[false, {}, undefined],
		[0, {}, undefined],
		[{ value: 1n }, { "x-duplojs-response-json-codecs": "" }, "json-codecs"],
		[1n, { "x-duplojs-response-json-codecs": "0" }, "json-codecs"],
	])("negotiates predicted JSON from header presence for %s", (body, requestHeaders, expectedOptions) => {
		const response = new PredictedResponse("200", "test", body);
		const next = vi.fn();

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
			request: createTestRequest({ headers: requestHeaders }),
			next,
		});

		expect(response.headers?.["content-type"]).toBe("application/json; charset=utf-8");
		expect(response.headers?.["x-duplojs-body-options"]).toBe(expectedOptions);
		expect(response.headers?.vary).toBe("x-duplojs-response-json-codecs");
		expect(next).toHaveBeenCalledTimes(1);
	});

	it("keeps ordinary responses in standard JSON even when the client supports codecs", () => {
		const response = new Response("200", "test", { value: true });

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
			request: codecRequest,
		});

		expect(response.headers?.["content-type"]).toBe("application/json; charset=utf-8");
		expect(response.headers?.["x-duplojs-body-options"]).toBeUndefined();
	});

	it.each<[body: unknown, contentType: string, options: string | undefined]>([
		[{ value: 1 }, "application/json", undefined],
		["{\"value\":1}", "application/json", "json-codecs"],
		[{ value: 1n }, "application/custom+json", "json-codecs"],
	])("preserves explicit representation headers for %s", (body, contentType, options) => {
		const response = new PredictedResponse("200", "test", body)
			.setHeader("content-type", contentType)
			.setHeader("x-duplojs-body-options", options)
			.setHeader("vary", "Accept");

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
			request: codecRequest,
		});

		expect(response.body).toBe(body);
		expect(response.headers?.["content-type"]).toBe(contentType);
		expect(response.headers?.["x-duplojs-body-options"]).toBe(options);
		expect(response.headers?.vary).toBe("Accept");
	});

	it.each<[vary: string | string[], expected: string | string[]]>([
		["Accept-Encoding", "Accept-Encoding, x-duplojs-response-json-codecs"],
		[["Accept-Encoding", "x-duplojs-response-json-codecs"], ["Accept-Encoding", "x-duplojs-response-json-codecs"]],
	])("varies JSON independently of cache-control and preserves %s", (vary, expected) => {
		const response = new PredictedResponse("200", "test", {})
			.setHeader("cache-control", "no-store")
			.setHeader("vary", vary);

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
		});

		expect(response.headers?.vary).toStrictEqual(expected);
		expect(response.headers?.["cache-control"]).toBe("no-store");
	});

	it.each<[body: string | Error, expectedBody: string]>([
		["already serialized", "already serialized"],
		[new Error("failure"), "Error: failure"],
	])("keeps text and errors textual when codecs are supported: %s", (body, expectedBody) => {
		const response = new PredictedResponse("200", "test", body);

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
			request: codecRequest,
		});

		expect(response.body).toBe(expectedBody);
		expect(response.headers?.["x-duplojs-body-options"]).toBeUndefined();
	});

	it("does not mark files or ordinary streams as JSON codecs", () => {
		const responses = [
			new PredictedResponse("200", "test", DSFile.createFileInterface(DPath.declareSegment("file.json"))),
			new StreamPredictedResponse("200", "test", () => undefined),
			new StreamTextPredictedResponse("200", "test", () => undefined),
		];
		for (const response of responses) {
			defaultHook.beforeSendResponse({
				...hookContext,
				currentResponse: response,
				request: codecRequest,
			});

			expect(response.headerInclude("x-duplojs-body-options", "json-codecs")).toBe(false);
		}
	});

	it.each<[headers: Record<string, string>, expectedOptions: string | undefined]>([
		[{}, undefined],
		[{ "x-duplojs-response-json-codecs": "1" }, "json-codecs"],
	])("negotiates SSE without caching for %s", (headers, expectedOptions) => {
		const response = new ServerSentEventsPredictedResponse("200", "test", () => undefined);

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
			request: createTestRequest({ headers }),
		});

		expect(response.headers?.["x-duplojs-body-options"]).toBe(expectedOptions);
		expect(response.headers?.["content-type"]).toBe("text/event-stream");
		expect(response.headers?.["cache-control"]).toBe("no-store");
	});

	it("announces the JSON event parser alongside an explicit SSE content-type", () => {
		const response = new ServerSentEventsPredictedResponse("200", "test", () => undefined)
			.setHeader("content-type", "text/event-stream");

		defaultHook.beforeSendResponse({
			...hookContext,
			currentResponse: response,
			request: codecRequest,
		});

		expect(response.headers?.["content-type"]).toBe("text/event-stream");
		expect(response.headers?.["x-duplojs-body-options"]).toBe("json-codecs");
	});
});

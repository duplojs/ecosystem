import { fsSpy } from "@test-utils/fs";
import { createHub, defaultJsonCodecs, type HttpServerParams, Response, ServerSentEventsPredictedResponse, StreamPredictedResponse, StreamTextPredictedResponse, exitHookFunction, nextHookFunction } from "@core";
import { createFakeRequest } from "@test-utils/request";
import { initNodeHook } from "@interface-node";
import * as DSFile from "@duplojs/server/file";
import { EventEmitter } from "stream";
import { testHub } from "@test-utils/hub";
import * as DCommon from "@duplojs/lang/common";
import { setEnvironment, TESTImplementation } from "@duplojs/server";
import * as DPath from "@duplojs/lang/path";
import * as DSPath from "@duplojs/server/path";

describe("makeNodeHook", () => {
	beforeEach(() => {
		setEnvironment("TEST");
		TESTImplementation.clear();
	});

	afterEach(() => {
		TESTImplementation.clear();
		setEnvironment("NODE");
		vi.restoreAllMocks();
	});
	const baseServerParams: HttpServerParams = {
		interface: "node",
		host: "localhost",
		port: 3000,
		maxBodySize: 100,
		informationHeaderKey: "information",
		fromHookHeaderKey: "from-hook",
		predictedHeaderKey: "predicted",
		uploadFolder: DCommon.cast("upload"),
	};

	const hooks = initNodeHook(testHub, baseServerParams);

	describe("beforeSendResponse", () => {
		it("sets headers and calls writeHead", () => {
			const request = createFakeRequest();
			const writeHeadSpy = vi.spyOn(request.raw.response, "writeHead");
			const currentResponse = new Response("205", "ok", { ok: true })
				.setHeader("content-type", "application/json; charset=utf-8");

			hooks.beforeSendResponse({
				request,
				currentResponse,
				exit: exitHookFunction,
			} as any);

			expect(writeHeadSpy).toHaveBeenCalledWith(
				205,
				{
					"content-type": "application/json; charset=utf-8",
				},
			);
		});
	});

	describe("sendResponse", () => {
		it.each([
			{
				options: "json-codecs",
				requestHeaders: {},
				body: { value: 42n },
				expected: defaultJsonCodecs.jsonStringify({ value: 42n }),
			},
			{
				options: ["other", " json-codecs, custom "],
				requestHeaders: {},
				body: 42n,
				expected: defaultJsonCodecs.jsonStringify(42n),
			},
			{
				options: undefined,
				requestHeaders: { "x-duplojs-response-json-codecs": "1" },
				body: { date: new Date("2025-01-01T00:00:00.000Z") },
				expected: "{\"date\":\"2025-01-01T00:00:00.000Z\"}",
			},
			{
				options: "json-codecs",
				requestHeaders: {},
				body: "{\"already\":\"serialized\"}",
				expected: "{\"already\":\"serialized\"}",
			},
			{
				options: undefined,
				requestHeaders: {},
				body: false,
				expected: "false",
			},
			{
				options: undefined,
				requestHeaders: {},
				body: null,
				expected: "null",
			},
		])("serializes $body according to response options $options", async({ options, requestHeaders, body, expected }) => {
			const request = createFakeRequest({ headers: requestHeaders });
			const currentResponse = new Response("200", "test", body).setHeader("x-duplojs-body-options", options);

			await hooks.sendResponse({
				request,
				currentResponse,
				exit: exitHookFunction,
			} as never);

			expect(request.raw.response._getData()).toBe(expected);
			expect(request.raw.response._isEndCalled()).toBe(true);
		});

		it("propagates standard JSON bigint errors without a selected codec representation", async() => {
			const request = createFakeRequest({ headers: { "x-duplojs-response-json-codecs": "1" } });
			const currentResponse = new Response("200", "test", { value: 42n });

			await expect(hooks.sendResponse({
				request,
				currentResponse,
				exit: exitHookFunction,
			} as never)).rejects.toBeInstanceOf(TypeError);
			expect(request.raw.response._isEndCalled()).toBe(false);
		});

		it("uses the hub serializer for selected JSON and SSE representations", async() => {
			const jsonStringify = vi.fn(() => "\"custom\"");
			const hub = createHub({ environment: "DEV" }).setJsonCodecs({
				...defaultJsonCodecs,
				jsonStringify,
			});
			const nodeHooks = initNodeHook(hub, baseServerParams);
			const request = createFakeRequest();
			const response = new Response("200", "test", { value: 1 }).setHeader("x-duplojs-body-options", "json-codecs");

			await nodeHooks.sendResponse({
				request,
				currentResponse: response,
				exit: exitHookFunction,
			} as never);

			expect(request.raw.response._getData()).toBe("\"custom\"");
			const sseRequest = createFakeRequest();
			const write = sseRequest.raw.response.write;
			vi.spyOn(sseRequest.raw.response, "write").mockImplementation((chunk: any) => {
				write(chunk);
				return true;
			});
			const sseResponse = new ServerSentEventsPredictedResponse("200", "test", async({ send }) => {
				await send("json", { value: 2 });
				await send("text", "plain");
			}).setHeader("x-duplojs-body-options", "json-codecs");

			await nodeHooks.sendResponse({
				request: sseRequest,
				currentResponse: sseResponse,
				exit: exitHookFunction,
			} as never);
			await vi.waitFor(() => expect(sseRequest.raw.response._isEndCalled()).toBe(true));

			expect(jsonStringify).toHaveBeenCalledTimes(2);
			expect(jsonStringify).toHaveBeenNthCalledWith(1, { value: 1 });
			expect(jsonStringify).toHaveBeenNthCalledWith(2, { value: 2 });
			expect(sseRequest.raw.response._getData()).toBe("event: json\ncontent-type: application/json\ndata: \"custom\"\n\nevent: text\ndata: plain\n\n");
		});
		it("writes object body", async() => {
			const request = createFakeRequest();

			await hooks.sendResponse!({
				request,
				currentResponse: new Response("200", "test", { ok: true }),
				exit: exitHookFunction,
			} as any);

			expect(request.raw.response._getData()).toBe(JSON.stringify({ ok: true }));
			expect(request.raw.response._isEndCalled()).toBe(true);
		});

		it("writes string body", async() => {
			const request = createFakeRequest();

			await hooks.sendResponse!({
				request,
				currentResponse: new Response("200", "test", "text"),
				exit: exitHookFunction,
			} as any);

			expect(request.raw.response._getData()).toBe("text");
			expect(request.raw.response._isEndCalled()).toBe(true);
		});

		it("writes number body", async() => {
			const request = createFakeRequest();

			await hooks.sendResponse!({
				request,
				currentResponse: new Response("200", "test", 42),
				exit: exitHookFunction,
			} as any);

			expect(request.raw.response._getData()).toBe("42");
			expect(request.raw.response._isEndCalled()).toBe(true);
		});

		it("writes error body", async() => {
			const request = createFakeRequest();

			await hooks.sendResponse!({
				request,
				currentResponse: new Response("200", "test", new Error("boom")),
				exit: exitHookFunction,
			} as any);

			expect(request.raw.response._getData()).toBe("Error: boom");
			expect(request.raw.response._isEndCalled()).toBe(true);
		});

		it("writes nothing for unsupported types", async() => {
			const request = createFakeRequest();

			await hooks.sendResponse!({
				request,
				currentResponse: new Response("200", "test", () => {}),
				exit: exitHookFunction,
			} as any);

			expect(request.raw.response._getData()).toBe("");
			expect(request.raw.response._isEndCalled()).toBe(true);
		});

		it("writes file body", async() => {
			const request = createFakeRequest({
				raw: {
					response: {
						eventEmitter: EventEmitter,
					},
				},
			});

			fsSpy.createReadStream.mockImplementation(() => ({
				pipe: (arg: any) => {
					expect(arg).toBe(request.raw.response);
				},
			}));

			setTimeout(() => {
				request.raw.response.emit("close");
			});

			await hooks.sendResponse({
				request,
				currentResponse: new Response("200", "test", DSFile.createFileInterface(DPath.declareSegment("test.txt"))),
				exit: exitHookFunction,
			} as any);

			expect(fsSpy.createReadStream).toBeCalledWith("test.txt");
		});

		it("streams a platform path while preserving the file interface path", async() => {
			const path = DPath.declareAbsolutePath("/DRV-C:/files/test.txt");
			const body = DSFile.createFileInterface(path);
			vi.spyOn(DSPath, "toPlatformPathOrThrow").mockReturnValueOnce("C:\\files\\test.txt");
			const request = createFakeRequest({
				raw: { response: { eventEmitter: EventEmitter } },
			});
			fsSpy.createReadStream.mockImplementation(() => ({
				pipe: () => request.raw.response.emit("close"),
			}));

			await hooks.sendResponse({
				request,
				currentResponse: new Response("200", "test", body),
				exit: exitHookFunction,
			} as any);

			expect(fsSpy.createReadStream).toHaveBeenLastCalledWith("C:\\files\\test.txt");
			expect(body.path).toBe(path);
		});
		describe("serverSentEvent", () => {
			it("send events", async() => {
				const request = createFakeRequest();

				const write = request.raw.response.write;
				request.raw.response.write = vi.fn()
					.mockImplementationOnce(
						(data) => {
							write(data);
							void DCommon.timeout().then(() => request.raw.response.emit("drain"));
							return false;
						},
					)
					.mockImplementationOnce(
						(data) => {
							write(data);
							return true;
						},
					);

				await hooks.sendResponse({
					request,
					currentResponse: new ServerSentEventsPredictedResponse(
						"200",
						"test",
						async({ send }) => {
							await send("test", "ok");
							await send("test", "ok2");
						},
					),
					exit: exitHookFunction,
				} as any);

				await DCommon.timeout(1000);

				expect(request.raw.response._getData()).toBe(
					"event: test\ndata: ok\n\nevent: test\ndata: ok2\n\n",
				);
				expect(request.raw.response._isEndCalled()).toBe(true);
			});

			it("client close request", async() => {
				const spyOnAbort = vi.fn();
				const request = createFakeRequest();

				await hooks.sendResponse({
					request,
					currentResponse: new ServerSentEventsPredictedResponse(
						"200",
						"test",
						({ send, onAbort }) => {
							onAbort(spyOnAbort);
						},
					),
					exit: exitHookFunction,
				} as any);

				await DCommon.timeout();

				expect(spyOnAbort).toHaveBeenCalledTimes(0);
				request.raw.request.emit("close");
				expect(spyOnAbort).toHaveBeenCalledTimes(1);
			});

			it("client close request", async() => {
				const spyOnAbort = vi.fn();
				const request = createFakeRequest();

				await hooks.sendResponse({
					request,
					currentResponse: new ServerSentEventsPredictedResponse(
						"200",
						"test",
						({ send, onAbort }) => {
							onAbort(spyOnAbort);
						},
					),
					exit: exitHookFunction,
				} as any);

				await DCommon.timeout();

				expect(spyOnAbort).toHaveBeenCalledTimes(0);
				request.raw.request.emit("close");
				expect(spyOnAbort).toHaveBeenCalledTimes(1);
			});

			it("inject lastId", async() => {
				const spyLastId = vi.fn();
				const request = createFakeRequest({
					headers: { "last-event-id": "test" },
				});

				await hooks.sendResponse({
					request,
					currentResponse: new ServerSentEventsPredictedResponse(
						"200",
						"test",
						({ send, onAbort, lastId }) => spyLastId(lastId),
					),
					exit: exitHookFunction,
				} as any);

				await DCommon.timeout();

				expect(spyLastId).toHaveBeenCalledWith("test");
			});
		});

		describe("streamResponse", () => {
			it("send stream chunks", async() => {
				const request = createFakeRequest();

				const write = request.raw.response.write;
				request.raw.response.write = vi.fn()
					.mockImplementationOnce(
						(data) => {
							write(data);
							void DCommon.timeout().then(() => request.raw.response.emit("drain"));
							return false;
						},
					)
					.mockImplementationOnce(
						(data) => {
							write(data);
							return true;
						},
					)
					.mockImplementationOnce(
						(data) => {
							write(data);
							return true;
						},
					);

				await hooks.sendResponse({
					request,
					currentResponse: new StreamPredictedResponse(
						"200",
						"test",
						async({ send }) => {
							await send(Buffer.from("ok"));
							await send("ok2");
							await send(new Uint8Array([10]));
						},
					),
					exit: exitHookFunction,
				} as any);

				await DCommon.timeout(100);

				expect(request.raw.response.write).toHaveBeenNthCalledWith(1, Buffer.from("ok"));
				expect(request.raw.response.write).toHaveBeenNthCalledWith(2, "ok2");
				expect(request.raw.response.write).toHaveBeenNthCalledWith(3, new Uint8Array([10]));
				expect(request.raw.response._isEndCalled()).toBe(true);
			});

			it("client close request", async() => {
				const spyOnAbort = vi.fn();
				const request = createFakeRequest();

				await hooks.sendResponse({
					request,
					currentResponse: new StreamPredictedResponse(
						"200",
						"test",
						({ onAbort }) => {
							onAbort(spyOnAbort);
						},
					),
					exit: exitHookFunction,
				} as any);

				await DCommon.timeout();

				expect(spyOnAbort).toHaveBeenCalledTimes(0);
				request.raw.request.emit("close");
				expect(spyOnAbort).toHaveBeenCalledTimes(1);
			});
		});

		describe("streamTextResponse", () => {
			it("send text stream chunks", async() => {
				const request = createFakeRequest();

				const write = request.raw.response.write;
				request.raw.response.write = vi.fn()
					.mockImplementationOnce(
						(data) => {
							write(data);
							void DCommon.timeout().then(() => request.raw.response.emit("drain"));
							return false;
						},
					)
					.mockImplementationOnce(
						(data) => {
							write(data);
							return true;
						},
					);

				await hooks.sendResponse({
					request,
					currentResponse: new StreamTextPredictedResponse(
						"200",
						"test",
						async({ send }) => {
							await send("ok");
							await send("ok2");
						},
					),
					exit: exitHookFunction,
				} as any);

				await DCommon.timeout(100);

				expect(request.raw.response._getData()).toBe("okok2");
				expect(request.raw.response._isEndCalled()).toBe(true);
			});

			it("client close request", async() => {
				const spyOnAbort = vi.fn();
				const request = createFakeRequest();

				await hooks.sendResponse({
					request,
					currentResponse: new StreamTextPredictedResponse(
						"200",
						"test",
						({ onAbort }) => {
							onAbort(spyOnAbort);
						},
					),
					exit: exitHookFunction,
				} as any);

				await DCommon.timeout();

				expect(spyOnAbort).toHaveBeenCalledTimes(0);
				request.raw.request.emit("close");
				expect(spyOnAbort).toHaveBeenCalledTimes(1);
			});
		});
	});

	describe("afterSendResponse", () => {
		it("delete filesAttache", async() => {
			const spy = TESTImplementation.set("remove", vi.fn());
			const request = createFakeRequest();

			request.filesAttache = [DCommon.cast("test.txt"), DCommon.cast("tot.png")];

			await hooks.afterSendResponse!({
				request,
				next: nextHookFunction,
			} as any);

			expect(spy).toHaveBeenNthCalledWith(
				1,
				"test.txt",
			);
			expect(spy).toHaveBeenNthCalledWith(
				2,
				"tot.png",
			);
		});

		it("not delete filesAttache", async() => {
			const spy = TESTImplementation.set("remove", vi.fn());
			const request = createFakeRequest();

			await hooks.afterSendResponse!({
				request,
				next: nextHookFunction,
			} as any);

			expect(spy).not.toHaveBeenCalled();
		});
	});
});

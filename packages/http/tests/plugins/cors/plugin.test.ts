import { createHub, HookResponse, launchHookBeforeBuildRoute, launchHookServer, Request, Response, type RequestInitializationData, useRouteBuilder, type ResponseCode } from "@core";
import * as DCommon from "@duplojs/lang/common";
import * as DArray from "@duplojs/lang/array";
import { corsPlugin, type CorsPluginParams } from "@plugin-cors";
import { IgnoreRouteCorsMetadata } from "@plugin-cors/metadata";
import { createBodyReader } from "@test-utils/bodyReader";

export const basicRoutes = [
	useRouteBuilder("GET", "/users")
		.handler(
			(__, { response }) => response.noContent("list-users"),
		),
	useRouteBuilder("POST", "/users")
		.handler(
			(__, { response }) => response.noContent("create-user"),
		),
	useRouteBuilder("PUT", "/users")
		.handler(
			(__, { response }) => response.noContent("update-user"),
		),
] as const;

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

describe("cors plugin", () => {
	it("propagates a rejected origin decision without continuing to send the response", async() => {
		const error = new Error("origin verification failed");
		const allowOrigin = vi.fn().mockRejectedValue(error);
		const hub = createHub({ environment: "DEV" }).plug(corsPlugin({ allowOrigin }));
		const route = await launchHookBeforeBuildRoute(hub.aggregatesHooksHubLifeCycle("beforeBuildRoute"), basicRoutes[0]);
		const response = new Response("200", "test", undefined);
		const next = vi.fn(() => undefined as never);

		const pending = route.definition.hooks[0]!.beforeSendResponse!({
			request: createTestRequest(),
			currentResponse: response,
			next,
			exit: () => undefined as never,
		});

		await expect(pending).rejects.toBe(error);
		expect(next).not.toHaveBeenCalled();
		expect(response.headers?.["access-control-allow-origin"]).toBeUndefined();
	});

	it("waits for an asynchronous origin decision before continuing to send the response", async() => {
		vi.useFakeTimers();
		try {
			const allowOrigin = vi.fn(async() => {
				await DCommon.timeout(1);
				return true;
			});
			const hub = createHub({ environment: "DEV" }).plug(corsPlugin({ allowOrigin }));
			const route = await launchHookBeforeBuildRoute(hub.aggregatesHooksHubLifeCycle("beforeBuildRoute"), basicRoutes[0]);
			const response = new Response("200", "test", undefined);
			const next = vi.fn(() => undefined as never);
			const pending = route.definition.hooks[0]!.beforeSendResponse!({
				request: createTestRequest(),
				currentResponse: response,
				next,
				exit: () => undefined as never,
			});
			const callsBeforeOriginDecision = next.mock.calls.length;

			await vi.runAllTimersAsync();
			await pending;

			expect(callsBeforeOriginDecision).toBe(0);
			expect(response.headers?.["access-control-allow-origin"]).toBe("https://example.com");
			expect(next).toHaveBeenCalledTimes(1);
		} finally {
			vi.useRealTimers();
		}
	});

	it.each([
		{
			params: { allowOrigin: true },
			requestHeaders: {},
			expectedAllowed: "x-duplojs-response-json-codecs, x-duplojs-body-options",
			expectedMethods: undefined,
			expectedOrigins: ["*", "https://example.com"],
			expectedCredentials: undefined,
		},
		{
			params: {
				allowOrigin: ["https://example.com"],
				allowMethods: "POST",
				allowHeaders: "Authorization",
			},
			requestHeaders: {},
			expectedAllowed: "Authorization, x-duplojs-response-json-codecs, x-duplojs-body-options",
			expectedMethods: "POST",
			expectedOrigins: ["https://example.com"],
			expectedCredentials: undefined,
		},
		{
			params: {
				allowOrigin: /^https:\/\/example\.com$/,
				credentials: true,
				allowHeaders: true,
			},
			requestHeaders: { "access-control-request-headers": "Authorization, X-Test" },
			expectedAllowed: "Authorization, X-Test, x-duplojs-response-json-codecs, x-duplojs-body-options",
			expectedMethods: undefined,
			expectedOrigins: ["https://example.com"],
			expectedCredentials: "true",
		},
		{
			params: {
				credentials: true,
				allowHeaders: true,
			},
			requestHeaders: { "access-control-request-headers": ["Authorization", "X-Test"] },
			expectedAllowed: "Authorization, X-Test, x-duplojs-response-json-codecs, x-duplojs-body-options",
			expectedMethods: undefined,
			expectedOrigins: [undefined],
			expectedCredentials: "true",
		},
		{
			params: {
				credentials: true,
				allowHeaders: true,
			},
			requestHeaders: {},
			expectedAllowed: "x-duplojs-response-json-codecs, x-duplojs-body-options",
			expectedMethods: undefined,
			expectedOrigins: [undefined],
			expectedCredentials: "true",
		},
	] satisfies readonly {
		params: CorsPluginParams;
		requestHeaders: Record<string, string | string[]>;
		expectedAllowed: string;
		expectedMethods: string | undefined;
		expectedOrigins: readonly (string | undefined)[];
		expectedCredentials: string | undefined;
	}[])("applies OPTIONS negotiation for $params", async({ params, requestHeaders, expectedAllowed, expectedMethods, expectedOrigins, expectedCredentials }) => {
		const hub = createHub({ environment: "DEV" }).plug(corsPlugin(params)).register(basicRoutes);
		await launchHookServer(hub.aggregatesHooksHubLifeCycle("beforeServerBuildRoutes"), hub, {} as never);
		const route = DArray.find(DArray.from(hub.routes), (route) => route.definition.method === "OPTIONS")!;
		const request = createTestRequest({ headers: requestHeaders });
		const response = route.definition.hooks[0]!.beforeRouteExecution!({
			request,
			response: (code, information) => new HookResponse("beforeRouteExecution", code, information, undefined),
			next: () => undefined as never,
			exit: () => undefined as never,
		}) as Response;
		for (const hook of route.definition.hooks) {
			await hook.beforeSendResponse?.({
				request,
				currentResponse: response,
				next: () => undefined as never,
				exit: () => undefined as never,
			});
		}

		expect(response.headers?.["access-control-allow-headers"]).toBe(expectedAllowed);
		expect(response.headers?.["access-control-allow-methods"]).toBe(expectedMethods);
		expect(expectedOrigins).toContain(response.headers?.["access-control-allow-origin"]);
		expect(response.headers?.["access-control-allow-credentials"]).toBe(expectedCredentials);
		expect(response.headerInclude("access-control-expose-headers", "x-duplojs-body-options")).toBe(true);
	});

	it("preserves existing headers and keeps Vary independent between responses for the same origin", async() => {
		const hub = createHub({ environment: "DEV" }).plug(corsPlugin({
			allowOrigin: true,
			exposeHeaders: ["ETag", "x-duplojs-body-options"],
		}));
		const route = await launchHookBeforeBuildRoute(hub.aggregatesHooksHubLifeCycle("beforeBuildRoute"), basicRoutes[0]);
		const hook = route.definition.hooks[0]!.beforeSendResponse!;
		const first = new Response("200", "test", {}).setHeader("vary", ["Accept-Encoding", "x-duplojs-response-json-codecs"])
			.setHeader("access-control-expose-headers", ["Custom", "ETag"]);
		const second = new Response("200", "test", {}).setHeader("vary", "*");

		for (const response of [first, second]) {
			await hook({
				request: createTestRequest(),
				currentResponse: response,
				next: () => undefined as never,
				exit: () => undefined as never,
			});
		}

		expect(first.headers?.vary).toStrictEqual(["Accept-Encoding, Origin", "x-duplojs-response-json-codecs"]);
		expect(first.headers?.["access-control-expose-headers"]).toStrictEqual(["Custom, x-duplojs-body-options", "ETag"]);
		expect(second.headers?.vary).toBe("*");
	});
	it("when building routes, injects cors options route", async() => {
		const hub = createHub({ environment: "DEV" })
			.plug(
				corsPlugin({
					allowOrigin: true,
					allowMethods: true,
				}),
			)
			.register(basicRoutes);

		await launchHookServer(
			hub.aggregatesHooksHubLifeCycle("beforeServerBuildRoutes"),
			hub,
			{} as never,
		);

		const routes = DArray.from(hub.routes);
		const optionsRoute = DArray.find(routes, (route) => route.definition.method === "OPTIONS");

		expect(routes).toHaveLength(4);
		expect(optionsRoute?.definition.paths).toStrictEqual(["/*"]);
		expect(optionsRoute?.definition.hooks).toHaveLength(2);

		const routeAfterHook = await launchHookBeforeBuildRoute(
			hub.aggregatesHooksHubLifeCycle("beforeBuildRoute"),
			basicRoutes[0],
		);

		expect(routeAfterHook.definition.hooks).toHaveLength(
			basicRoutes[0].definition.hooks.length + 1,
		);
	});

	it("when sending a standard response, applies cors headers", async() => {
		const hub = createHub({ environment: "DEV" })
			.plug(
				corsPlugin({
					allowOrigin: "https://example.com",
					exposeHeaders: ["x-test", "x-other"],
					credentials: true,
				}),
			)
			.register(basicRoutes);

		const routeAfterHook = await launchHookBeforeBuildRoute(
			hub.aggregatesHooksHubLifeCycle("beforeBuildRoute"),
			basicRoutes[0],
		);
		const response = new Response("204", "cors", undefined);
		const nextResult = Symbol("next");
		const beforeSendResponse = routeAfterHook.definition.hooks[0]!.beforeSendResponse!;

		const result = await beforeSendResponse({
			request: createTestRequest(),
			currentResponse: response,
			next: () => nextResult as never,
			exit: () => null as never,
		} as never);

		expect(result).toBe(nextResult);
		expect(response.headers).toStrictEqual({
			vary: "Origin",
			"access-control-allow-origin": "https://example.com",
			"access-control-expose-headers": "x-test, x-other, x-duplojs-body-options",
			"access-control-allow-credentials": "true",
		});
	});

	it("when allowOrigin is a function", async() => {
		const hub = createHub({ environment: "DEV" })
			.plug(
				corsPlugin({
					allowOrigin: DCommon.equal("https://example.com"),
				}),
			)
			.register(basicRoutes);

		const routeAfterHook = await launchHookBeforeBuildRoute(
			hub.aggregatesHooksHubLifeCycle("beforeBuildRoute"),
			basicRoutes[0],
		);
		const response = new Response("204", "cors", undefined);
		const nextResult = Symbol("next");
		const beforeSendResponse = routeAfterHook.definition.hooks[0]!.beforeSendResponse!;

		const result = await beforeSendResponse({
			request: createTestRequest(),
			currentResponse: response,
			next: () => nextResult as never,
			exit: () => null as never,
		} as never);

		expect(result).toBe(nextResult);
		expect(response.headers).toStrictEqual({
			vary: "Origin",
			"access-control-allow-origin": "https://example.com",
			"access-control-expose-headers": "x-duplojs-body-options",
		});
	});

	it("when route to the IgnoreRouteCorsMetadata, does not inject cors hook", async() => {
		const hub = createHub({ environment: "DEV" })
			.plug(
				corsPlugin({
					allowOrigin: true,
				}),
			)
			.register(basicRoutes);
		const ignoredRoute = useRouteBuilder("GET", "/ignored", {
			metadata: [IgnoreRouteCorsMetadata()],
		}).handler(
			(__, { response }) => response.noContent("ignored"),
		);

		const routeAfterHook = await launchHookBeforeBuildRoute(
			hub.aggregatesHooksHubLifeCycle("beforeBuildRoute"),
			ignoredRoute,
		);

		expect(routeAfterHook).toBe(ignoredRoute);
	});

	it("i'm out of ideas for 'it message'", async() => {
		const hub = createHub({ environment: "DEV" })
			.plug(
				corsPlugin({
					allowMethods: ["GET", "POST"],
					allowHeaders: ["content-type", "authorization"],
					maxAge: 60,
				}),
			)
			.register(basicRoutes);

		await launchHookServer(
			hub.aggregatesHooksHubLifeCycle("beforeServerBuildRoutes"),
			hub,
			{} as never,
		);

		const optionsRoute = DArray.find(
			DArray.from(hub.routes),
			(route) => route.definition.method === "OPTIONS",
		)!;
		const beforeRouteExecution = optionsRoute.definition.hooks[0]!.beforeRouteExecution!;

		const response = beforeRouteExecution({
			request: createTestRequest(),
			response: (code, information) => new HookResponse("beforeRouteExecution", code, information, undefined),
			next: () => null as never,
			exit: () => null as never,
		}) as HookResponse<ResponseCode, string, unknown>;

		expect(response.headers).toStrictEqual({
			"access-control-allow-methods": "GET, POST",
			"access-control-allow-headers": "content-type, authorization, x-duplojs-response-json-codecs, x-duplojs-body-options",
			"access-control-max-age": "60",
		});
	});

	it("when allowMethods is true, resolves methods from request path", async() => {
		const hub = createHub({ environment: "DEV" })
			.plug(
				corsPlugin({
					allowMethods: true,
				}),
			)
			.register(basicRoutes);

		await launchHookServer(
			hub.aggregatesHooksHubLifeCycle("beforeServerBuildRoutes"),
			hub,
			{} as never,
		);

		const optionsRoute = DArray.find(
			DArray.from(hub.routes),
			(route) => route.definition.method === "OPTIONS",
		)!;
		const beforeRouteExecution = optionsRoute.definition.hooks[0]!.beforeRouteExecution!;

		const response = beforeRouteExecution({
			request: createTestRequest({
				path: "/users",
				matchedPath: "/*",
			}),
			response: (code, information) => new HookResponse("beforeRouteExecution", code, information, undefined),
			next: () => null as never,
			exit: () => null as never,
		}) as HookResponse<ResponseCode, string, unknown>;

		expect(response.headers).toStrictEqual({
			"access-control-allow-methods": "GET, POST, PUT",
			"access-control-allow-headers": "x-duplojs-response-json-codecs, x-duplojs-body-options",
		});
	});

	it("when allowHeaders accepts everything (*)", async() => {
		const hub = createHub({ environment: "DEV" })
			.plug(
				corsPlugin({
					allowHeaders: true,
				}),
			)
			.register(basicRoutes);

		await launchHookServer(
			hub.aggregatesHooksHubLifeCycle("beforeServerBuildRoutes"),
			hub,
			{} as never,
		);

		const optionsRoute = DArray.find(
			DArray.from(hub.routes),
			(route) => route.definition.method === "OPTIONS",
		)!;
		const beforeRouteExecution = optionsRoute.definition.hooks[0]!.beforeRouteExecution!;

		const response = beforeRouteExecution({
			request: createTestRequest(),
			response: (code, information) => new HookResponse("beforeRouteExecution", code, information, undefined),
			next: () => null as never,
			exit: () => null as never,
		}) as HookResponse<ResponseCode, string, unknown>;

		expect(response.headers).toStrictEqual({
			"access-control-allow-headers": "*, x-duplojs-response-json-codecs, x-duplojs-body-options",
		});
	});
});

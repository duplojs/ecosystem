import type * as DCommon from "@duplojs/lang/common";
import * as DObject from "@duplojs/lang/object";
import * as DGenerator from "@duplojs/lang/generator";
import { createKind } from "./kind";
import { type ClientRequestInitParams, type ClientRequestParamsHeaders, type ClientRequestParams, type Hooks, type RequestHook, type ResponseHook, type InformationHook, type CodeHook, type ResponseTypeHook, type ExpectedResponseHook, type NotPredictedResponseHook, type ErrorHook, type AllClientResponse, type BeforeRetryServerEventHook, type CloseServerEventHook, type ErrorServerEventHook, type StartServerEventHook, type ReceiveEventServerEventHook, type ClientCacheInitialValues, type ClientCacheStore, type CloseStreamHook, type ReceiveDataStreamHook, type ErrorStreamHook, type StartStreamHook, type RouteContractToClientResponse, type RouteContractToClientRequestParams } from "./types";
import { PromiseRequest } from "./promiseRequest";
import { autoCreateCacheKey } from "./clientCache";
import type * as DKind from "@duplojs/lang/kind";
import { type RoutePath, type RouteContract } from "@core";
import { defaultJsonCodecs, type JsonCodecs } from "@core/jsonCodec";

export const httpClientKind = createKind("http-client");

type MaybeRequestParams<
	GenericRequestParams extends object,
> = {} extends GenericRequestParams
	? [params?: GenericRequestParams]
	: [params: GenericRequestParams];

type GetRouteContractPath<
	GenericRouteContract extends RouteContract,
	GenericPath extends GenericRouteContract["path"],
> = GenericRouteContract extends RouteContract
	? DCommon.IsNever<
		Extract<GenericPath, GenericRouteContract["path"]>
	> extends true
		? never
		: GenericRouteContract["path"]
	: never;

type HttpClientRequestMethod<
	GenericRouteContract extends RouteContract,
	GenericHookParams extends Record<string, unknown>,
	GenericMethod extends string,
> = DCommon.IsEqual<GenericRouteContract, RouteContract> extends true
	? (
		path: string,
		params?: DCommon.SimplifyTopLevel<
			Omit<
				ClientRequestParams<GenericHookParams>,
				"method" | "path"
			>
		>,
	) => PromiseRequest<
		GenericHookParams,
		AllClientResponse<GenericHookParams>
	>
	: <
		GenericPath extends Extract<GenericRouteContract, { method: GenericMethod }>["path"],
		GenericMatchedPath extends GetRouteContractPath<
			Extract<GenericRouteContract, { method: GenericMethod }>,
			GenericPath
		>,
	>(
		path: GenericPath,
		...args: MaybeRequestParams<
			DCommon.SimplifyTopLevel<
				Omit<
					RouteContractToClientRequestParams<
						Extract<
							GenericRouteContract,
							{
								method: GenericMethod;
								path: GenericMatchedPath | GenericPath;
							}
						>,
						GenericHookParams
					>,
					"method" | "path"
				>
			>
		>
	) => PromiseRequest<
		GenericHookParams,
		RouteContractToClientResponse<
			Extract<
				GenericRouteContract,
				{
					method: GenericMethod;
					path: GenericMatchedPath;
				}
			>,
			GenericHookParams
		>
	>;

export interface HttpClientConfig {
	readonly baseUrl: string;
	readonly informationHeaderKey: string;
	readonly predictedHeaderKey: string;
	readonly disabledPredictedMode: boolean;
	readonly requestJsonCodecs: boolean;
	readonly jsonCodecs: JsonCodecs;
	readonly credentials?: ClientRequestInitParams["credentials"];
	readonly cache?: ClientRequestInitParams["cache"];
	readonly clientCacheInitialValues?: ClientCacheInitialValues;
}
export interface HttpClient<
	GenericRouteContract extends RouteContract = RouteContract,
	GenericHookParams extends Record<string, unknown> = Record<string, unknown>,
> extends DKind.Kind<typeof httpClientKind> {
	readonly config: HttpClientConfig;
	readonly hooks: Hooks;
	readonly defaultHeaders: Map<string, () => (string | undefined | null)>;
	readonly cacheStore: ClientCacheStore;

	addDefaultHeader(
		headerName: string,
		headerValue: DCommon.MayBeGetter<string | undefined | null>
	): void;

	addDefaultHeaders(
		headers: Record<
			string,
			DCommon.MayBeGetter<string | undefined | null>
		>
	): void;

	addRequestHook(hook: RequestHook<GenericHookParams>): void;
	addResponseHook(hook: ResponseHook<GenericHookParams>): void;
	addInformationHook(information: string, hook: InformationHook<GenericHookParams>): void;
	addCodeHook(code: string, hook: CodeHook<GenericHookParams>): void;
	addInformationalResponseTypeHook(hook: ResponseTypeHook<GenericHookParams>): void;
	addSuccessfulResponseTypeHook(hook: ResponseTypeHook<GenericHookParams>): void;
	addRedirectionResponseTypeHook(hook: ResponseTypeHook<GenericHookParams>): void;
	addClientErrorResponseTypeHook(hook: ResponseTypeHook<GenericHookParams>): void;
	addServerErrorResponseTypeHook(hook: ResponseTypeHook<GenericHookParams>): void;
	addExpectedResponseHook(hook: ExpectedResponseHook<GenericHookParams>): void;
	addNotPredictedResponseHook(hook: NotPredictedResponseHook<GenericHookParams>): void;
	addErrorHook(hook: ErrorHook<GenericHookParams>): void;
	addBeforeRetryServerEventHook(hook: BeforeRetryServerEventHook<GenericHookParams>): void;
	addCloseServerEventHook(hook: CloseServerEventHook<GenericHookParams>): void;
	addErrorServerEventHook(hook: ErrorServerEventHook<GenericHookParams>): void;
	addStartServerEventHook(hook: StartServerEventHook<GenericHookParams>): void;
	addReceiveEventServerEventHook(hook: ReceiveEventServerEventHook<GenericHookParams>): void;
	addCloseStreamHook(hook: CloseStreamHook<GenericHookParams>): void;
	addReceiveDataStreamHook(hook: ReceiveDataStreamHook<GenericHookParams>): void;
	addErrorStreamHook(hook: ErrorStreamHook<GenericHookParams>): void;
	addStartStreamHook(hook: StartStreamHook<GenericHookParams>): void;

	request<
		GenericClientRequestParams extends RouteContractToClientRequestParams<
			GenericRouteContract,
			GenericHookParams
		>,
		GenericMatchedPath extends GetRouteContractPath<
			Extract<GenericRouteContract, { method: GenericClientRequestParams["method"] }>,
			GenericClientRequestParams["path"]
		>,
	>(
		params: GenericClientRequestParams
	): PromiseRequest<
		GenericHookParams,
		DCommon.IsEqual<GenericRouteContract, RouteContract> extends true
			? AllClientResponse<GenericHookParams>
			: RouteContractToClientResponse<
				Extract<
					GenericRouteContract,
					{
						method: GenericClientRequestParams["method"];
						path: GenericMatchedPath;
					}
				>,
				GenericHookParams
			>
	>;

	get: HttpClientRequestMethod<
		GenericRouteContract,
		GenericHookParams,
		"GET"
	>;

	post: HttpClientRequestMethod<
		GenericRouteContract,
		GenericHookParams,
		"POST"
	>;

	put: HttpClientRequestMethod<
		GenericRouteContract,
		GenericHookParams,
		"PUT"
	>;

	patch: HttpClientRequestMethod<
		GenericRouteContract,
		GenericHookParams,
		"PATCH"
	>;

	delete: HttpClientRequestMethod<
		GenericRouteContract,
		GenericHookParams,
		"DELETE"
	>;
}

export interface CreateHttpClientParams {
	readonly baseUrl: string;
	readonly hooks?: Partial<Hooks>;
	readonly credentials?: ClientRequestInitParams["credentials"];
	readonly cache?: ClientRequestInitParams["cache"];
	readonly informationHeaderKey?: string;
	readonly predictedHeaderKey?: string;
	readonly disabledPredictedMode?: boolean;
	readonly requestJsonCodecs?: boolean;
	readonly jsonCodecs?: JsonCodecs;
	readonly clientCacheInitialValues?: ClientCacheInitialValues;
}

export function createHttpClient<
	GenericRouteContract extends RouteContract = RouteContract,
	GenericHookParams extends Record<string, unknown> = Record<string, unknown>,
>(
	clientParams: CreateHttpClientParams,
): HttpClient<
	GenericRouteContract,
	GenericHookParams
> {
	const cacheStore: ClientCacheStore = new Map(
		clientParams.clientCacheInitialValues
			? DObject.entries(clientParams.clientCacheInitialValues)
			: [],
	);

	const hooks = DObject.override<Hooks>(
		{
			request: [],
			response: [],
			information: {},
			code: {},
			informationalResponseType: [],
			successfulResponseType: [],
			redirectionResponseType: [],
			clientErrorResponseType: [],
			serverErrorResponseType: [],
			expectedResponse: [],
			error: [],
			notPredictedResponse: [],
			beforeRetryServerEvent: [],
			closeServerEvent: [],
			errorServerEvent: [],
			receiveEventServerEvent: [],
			startServerEvent: [],
			closeStream: [],
			errorStream: [],
			receiveDataStream: [],
			startStream: [],
		},
		clientParams.hooks ?? {},
	);

	const config: HttpClientConfig = {
		baseUrl: clientParams.baseUrl,
		disabledPredictedMode: clientParams.disabledPredictedMode ?? false,
		requestJsonCodecs: clientParams.requestJsonCodecs ?? true,
		jsonCodecs: clientParams.jsonCodecs ?? defaultJsonCodecs,
		informationHeaderKey: clientParams.informationHeaderKey ?? "information",
		predictedHeaderKey: clientParams.predictedHeaderKey ?? "predicted",
		cache: clientParams.cache,
		credentials: clientParams.credentials,
	};

	const defaultHeaders: HttpClient["defaultHeaders"] = new Map();

	const self: HttpClient = httpClientKind.setTo(
		{
			config,
			hooks,
			defaultHeaders,
			cacheStore,
			addDefaultHeader(headerName, headerValue) {
				defaultHeaders.set(
					headerName,
					typeof headerValue === "function"
						? headerValue
						: () => headerValue,
				);
			},
			addDefaultHeaders(headers) {
				for (const [header, headerValue] of DObject.entries(headers)) {
					self.addDefaultHeader(header, headerValue);
				}
			},
			addRequestHook(hook) {
				hooks.request.push(hook);
			},
			addResponseHook(hook) {
				hooks.response.push(hook);
			},
			addInformationHook(information, hook) {
				hooks.information[information] ??= [];
				hooks.information[information].push(hook);
			},
			addCodeHook(code, hook) {
				hooks.code[code] ??= [];
				hooks.code[code].push(hook);
			},
			addInformationalResponseTypeHook(hook) {
				hooks.informationalResponseType.push(hook);
			},
			addSuccessfulResponseTypeHook(hook) {
				hooks.successfulResponseType.push(hook);
			},
			addRedirectionResponseTypeHook(hook) {
				hooks.redirectionResponseType.push(hook);
			},
			addClientErrorResponseTypeHook(hook) {
				hooks.clientErrorResponseType.push(hook);
			},
			addServerErrorResponseTypeHook(hook) {
				hooks.serverErrorResponseType.push(hook);
			},
			addExpectedResponseHook(hook) {
				hooks.expectedResponse.push(hook);
			},
			addNotPredictedResponseHook(hook) {
				hooks.notPredictedResponse.push(hook);
			},
			addErrorHook(hook) {
				hooks.error.push(hook);
			},
			addBeforeRetryServerEventHook(hook) {
				hooks.beforeRetryServerEvent.push(hook);
			},
			addCloseServerEventHook(hook) {
				hooks.closeServerEvent.push(hook);
			},
			addErrorServerEventHook(hook) {
				hooks.errorServerEvent.push(hook);
			},
			addReceiveEventServerEventHook(hook) {
				hooks.receiveEventServerEvent.push(hook);
			},
			addStartServerEventHook(hook) {
				hooks.startServerEvent.push(hook);
			},
			addCloseStreamHook(hook) {
				hooks.closeStream.push(hook);
			},
			addReceiveDataStreamHook(hook) {
				hooks.receiveDataStream.push(hook);
			},
			addErrorStreamHook(hook) {
				hooks.errorStream.push(hook);
			},
			addStartStreamHook(hook) {
				hooks.startStream.push(hook);
			},
			request(params) {
				const headers = DGenerator.reduce(
					defaultHeaders.entries(),
					DGenerator.reduceFrom<ClientRequestParamsHeaders>({}),
					({ item, lastValue, next }) => {
						const value = item[1]();
						if (value !== undefined) {
							lastValue[item[0]] = `${value}`;
						}

						return next(lastValue);
					},
				);

				return new PromiseRequest({
					hooks,
					baseUrl: config.baseUrl,
					...params,
					headers: {
						...headers,
						...params.headers,
					},
					initParams: {
						...params.initParams,
						credentials: params.initParams?.credentials ?? clientParams.credentials,
						cache: params.initParams?.cache ?? clientParams.cache,
					},
					predictedHeaderKey: config.predictedHeaderKey,
					informationHeaderKey: config.informationHeaderKey,
					disabledPredicateMode: config.disabledPredictedMode,
					requestJsonCodecs: params.requestJsonCodecs ?? config.requestJsonCodecs,
					jsonCodecs: config.jsonCodecs,
					abortController: params.abortController ?? new AbortController(),
					cacheStore: cacheStore,
					clientCache: params.clientCache === "auto"
						? autoCreateCacheKey
						: params.clientCache,
				});
			},
			get: ((path: RoutePath, params?: object) => self.request({
				method: "GET",
				path,
				...params,
			})) as never,
			post: ((path: RoutePath, params?: object) => self.request({
				method: "POST",
				path,
				...params,
			})) as never,
			put: ((path: RoutePath, params?: object) => self.request({
				method: "PUT",
				path,
				...params,
			})) as never,
			patch: ((path: RoutePath, params?: object) => self.request({
				method: "PATCH",
				path,
				...params,
			})) as never,
			delete: ((path: RoutePath, params?: object) => self.request({
				method: "DELETE",
				path,
				...params,
			})) as never,
		} satisfies DKind.Remove<HttpClient>,
		null,
	);

	return self as never;
}

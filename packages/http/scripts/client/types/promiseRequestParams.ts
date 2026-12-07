import { type CreateClientCacheKey, type ClientCacheStore } from "./clientCache";
import { type ClientRequestParams } from "./clientRequestParams";
import { type Hooks } from "./hooks";
import { type JsonCodecs } from "@core/jsonCodec";

export interface PromiseRequestParams<
	GenericHookParams extends Record<string, unknown> = Record<string, unknown>,
> extends ClientRequestParams<GenericHookParams> {
	baseUrl: string;
	jsonCodecs: JsonCodecs;
	requestJsonCodecs: boolean;
	hooks: Hooks;
	informationHeaderKey: string;
	predictedHeaderKey: string;
	disabledPredicateMode: boolean;
	abortController: AbortController;
	cacheStore: ClientCacheStore;
	clientCache?: CreateClientCacheKey<GenericHookParams>;
}

import { type Hub } from "@core/hub";
import { HookResponse, ServerSentEventsPredictedResponse, PredictedResponse, StreamPredictedResponse, StreamTextPredictedResponse } from "@core/response";
import { createHookRouteLifeCycle } from "@core/route";
import { type HttpServerParams } from "@core/types";
import * as DSFile from "@duplojs/server/file";
import { bodyOptionsHeaderKey, streamBodyOption, jsonCodecsBodyOption } from "@core/bodyOptions";
import { responseJsonCodecsHeaderKey } from "@core/jsonCodec";
import * as DObject from "@duplojs/lang/object";

export function initDefaultHook(
	hub: Hub,
	serverParams: HttpServerParams,
) {
	const informationHeaderKey = serverParams.informationHeaderKey;
	const predictedHeaderKey = serverParams.predictedHeaderKey;
	const fromHookHeaderKey = serverParams.fromHookHeaderKey;
	const isDev = hub.config.environment === "DEV";

	return createHookRouteLifeCycle({
		beforeSendResponse({ request, currentResponse, next }) {
			const useJsonCodecs = DObject.hasKeys(request.headers, responseJsonCodecsHeaderKey);

			if (!currentResponse.headers?.["content-type"]) {
				const body = currentResponse.body;

				if (
					typeof body === "string"
					|| body instanceof Error
				) {
					currentResponse.body = body.toString();
					currentResponse.setHeader("content-type", "text/plain; charset=utf-8");
				} else if (DSFile.isFileInterfaceFromUnknown(body)) {
					const filename = body.getName();
					const filenameHeader = filename
						? ` filename="${filename}"`
						: "";
					currentResponse
						.setHeader("content-type", body.getMimeType() ?? "application/octet-stream")
						.setHeader("content-disposition", `attachment;${filenameHeader}`);
				} else if (
					typeof body === "object"
					|| typeof body === "number"
					|| typeof body === "boolean"
					|| (typeof body === "bigint" && useJsonCodecs)
				) {
					currentResponse.setHeader("content-type", "application/json; charset=utf-8");
					// a need for various intermediate layers to avoid
					// obscuring something that exists in multiple formats
					currentResponse.appendHeader("vary", responseJsonCodecsHeaderKey);

					if (currentResponse instanceof PredictedResponse && useJsonCodecs) {
						currentResponse.appendHeader(bodyOptionsHeaderKey, jsonCodecsBodyOption);
					}
				}
			}

			currentResponse.setHeader(informationHeaderKey, currentResponse.information);

			if (currentResponse instanceof PredictedResponse) {
				currentResponse.setHeader(predictedHeaderKey, "1");
			} else if (currentResponse instanceof ServerSentEventsPredictedResponse) {
				currentResponse.setHeader(predictedHeaderKey, "1");
				currentResponse.setHeader("transfer-encoding", "chunked");
				currentResponse.setHeader("content-type", "text/event-stream");
				currentResponse.setHeader("cache-control", "no-store");
				currentResponse.setHeader("connection", "keep-alive");
				if (useJsonCodecs) {
					currentResponse.appendHeader(bodyOptionsHeaderKey, jsonCodecsBodyOption);
				}
			} else if (currentResponse instanceof StreamPredictedResponse) {
				currentResponse.setHeader(predictedHeaderKey, "1");
				currentResponse.setHeader("transfer-encoding", "chunked");
				currentResponse.setHeader("content-type", "application/octet-stream");
				currentResponse.setHeader(bodyOptionsHeaderKey, streamBodyOption);
			} else if (currentResponse instanceof StreamTextPredictedResponse) {
				currentResponse.setHeader(predictedHeaderKey, "1");
				currentResponse.setHeader("transfer-encoding", "chunked");
				currentResponse.setHeader("content-type", "text/plain; charset=utf-8");
				currentResponse.setHeader(bodyOptionsHeaderKey, streamBodyOption);
			} else if (currentResponse instanceof HookResponse) {
				currentResponse.setHeader(fromHookHeaderKey, currentResponse.fromHook);
			}

			return next();
		},

	});
}

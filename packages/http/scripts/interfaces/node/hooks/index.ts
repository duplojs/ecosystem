import * as DSPath from "@duplojs/server/path";
import { type Hub } from "@core/hub";
import { PredictedResponse, ServerSentEventsPredictedResponse, StreamPredictedResponse, StreamTextPredictedResponse } from "@core/response";
import { createHookRouteLifeCycle } from "@core/route";
import { ServerSentEvents } from "@core/serverSentEvents";
import { Stream } from "@core/stream";
import { type HttpServerParams } from "@core/types";
import * as DSFile from "@duplojs/server/file";
import * as DArray from "@duplojs/lang/array";
import { createReadStream } from "node:fs";
import { bodyOptionsHeaderKey, jsonCodecsBodyOption } from "@core/bodyOptions";

export function initNodeHook(
	hub: Hub,
	serverParams: HttpServerParams,
) {
	const isDev = hub.config.environment === "DEV";

	return createHookRouteLifeCycle({
		beforeSendResponse({ request, currentResponse, exit }) {
			request.raw.response.writeHead(
				Number(currentResponse.code),
				currentResponse.headers,
			);

			return exit();
		},
		async sendResponse({ request, currentResponse, exit }) {
			const { response: rawResponse, request: rawRequest } = request.raw;
			const useJsonCodecs = currentResponse.headerInclude(bodyOptionsHeaderKey, jsonCodecsBodyOption);
			const jsonStringify = useJsonCodecs
				? hub.jsonCodecs.jsonStringify
				: JSON.stringify;

			if (currentResponse instanceof ServerSentEventsPredictedResponse) {
				const handler = ServerSentEvents.init(
					currentResponse.startSendingEvents,
					{
						jsonStringify,
						lastId: typeof request.headers["last-event-id"] === "string"
							? request.headers["last-event-id"]
							: null,
					},
				);
				rawRequest.on("close", handler.abort);
				void handler.start(
					(value) => new Promise(
						(resolve) => {
							if (!rawResponse.write(value)) {
								rawResponse.once("drain", resolve);
							} else {
								resolve();
							}
						},
					),
					() => void rawResponse.end(),
				);
				return exit();
			} else if (
				currentResponse instanceof StreamPredictedResponse
				|| currentResponse instanceof StreamTextPredictedResponse
			) {
				const handler = Stream.init(
					currentResponse.startStream,
				);
				rawRequest.on("close", handler.abort);
				void handler.start(
					(value) => new Promise(
						(resolve) => {
							if (
								!rawResponse.write(
									(
										value instanceof Buffer
										|| value instanceof Uint8Array
									)
										? value
										: String(value),
								)
							) {
								rawResponse.once("drain", resolve);
							} else {
								resolve();
							}
						},
					),
					() => void rawResponse.end(),
				);
				return exit();
			}

			const body = currentResponse.body;

			if (body instanceof Error) {
				rawResponse.write(
					body.toString(),
				);
			} else if (DSFile.isFileInterfaceFromUnknown(body)) {
				await new Promise<void>((resolve, reject) => {
					createReadStream(DSPath.toPlatformPathOrThrow(body.path))
						.pipe(
							request.raw.response
								.once("error", reject)
								.once("close", resolve),
						);
				});
			} else if (
				typeof body === "object"
				|| typeof body === "number"
				|| typeof body === "boolean"
				|| (typeof body === "bigint" && useJsonCodecs)
			) {
				rawResponse.write(
					jsonStringify(body),
				);
			} else if (typeof body === "string") {
				rawResponse.write(body);
			}

			rawResponse.end();

			return exit();
		},
		async afterSendResponse({ request, next }) {
			if (request.filesAttache) {
				await Promise.all(
					DArray.map(
						request.filesAttache,
						(path) => DSFile.remove(path),
					),
				);
			}

			return next();
		},
	});
}

/* eslint-disable @typescript-eslint/prefer-for-of */
import * as DCommon from "@duplojs/lang/common";
import { Stream } from "./stream";

export namespace ServerSentEvents {
	export type DefinitionShape = Record<string, unknown>;

	export interface SendParams {
		id?: string;
		retry?: number | DCommon.TimeInString;
	}

	export interface StartSendingParams<
		GenericEvents extends DefinitionShape = DefinitionShape,
	> extends Stream.StartSendingParams {
		send(
			...args: {
				[Event in keyof GenericEvents]: [
					event: Event,
					...(
						GenericEvents[Event] extends undefined
							? [data?: GenericEvents[Event]]
							: [data: GenericEvents[Event]]
					),
					params?: SendParams,
				]
			}[keyof GenericEvents]
		): Promise<void>;
		readonly lastId: string | null;
	}

	export interface InitParams {
		readonly lastId: string | null;
		readonly jsonStringify: DCommon.Forward<(value: unknown) => string>;
	}

	const regexServerSentEventSplitStringData = /\r\n|\r|\n/;
	const nullIdRegexp = /\0|\n|\r/;
	export function init(
		startSendingEvents: (
			params: StartSendingParams,
		) => DCommon.MaybePromise<void>,
		{ lastId, jsonStringify }: InitParams,
	) {
		return Stream.init(
			(streamParams) => startSendingEvents({
				...streamParams,
				lastId,
				send: (event, data, params) => {
					if (streamParams.isClose()) {
						return Promise.resolve();
					} else if (streamParams.isAbort()) {
						return Promise.resolve();
					}
					let content = `event: ${event || "message"}\n`;
					if (typeof data === "string") {
						const splitData = data.split(regexServerSentEventSplitStringData);
						for (let index = 0; index < splitData.length; index++) {
							content += `data: ${splitData[index]}\n`;
						}
					} else if (data !== undefined) {
						content += `content-type: application/json\ndata: ${jsonStringify(data)}\n`;
					}

					if (typeof params?.id === "string" && !nullIdRegexp.test(params.id)) {
						content += `id: ${params.id}\n`;
					}

					if (params?.retry !== undefined) {
						content += `retry: ${DCommon.stringToMillisecond(params.retry)}\n`;
					}

					content += "\n";

					return streamParams.send(content);
				},
			}),
		);
	}
}

/**
 * @title Server-Sent Events
 *
 * Sélectionner et consommer les événements SSE typés d'une réponse.
 */
import { createHttpClient } from "@duplojs/http/client";
import * as DEither from "@duplojs/lang/either";
import type * as DCommon from "@duplojs/lang/common";
import type * as DChrono from "@duplojs/lang/chrono";

interface Routes {
	method: "GET";
	path: "/events";
	responses: {
		code: "200";
		information: "events.open";
		events: {
			progress: { percent: number };
			finished: {
				id: string;
				completedAt: DChrono.TheDate;
			};
		};
	};
}

declare function updateProgress(percent: number): void;

const client = createHttpClient<Routes>({
	baseUrl: "https://api.example.com",
});

const result = await client
	.get("/events")
	.whenReceiveServerEvent(
		"progress",
		(event) => updateProgress(event.data.percent),
	)
	.iWantInformation("events.open");

if (DEither.isRight(result)) {
	const response = DEither.unwrapRight(result);

	response.onReceiveEvent(
		"progress",
		(event) => {
			type CheckData = DCommon.ExpectType<
				typeof event.data,
				{ percent: number },
				"strict"
			>;

			updateProgress(event.data.percent);
		},
	);

	response.onReceiveEvent(
		"finished",
		(event, stream) => {
			type CheckCompletedAt = DCommon.ExpectType<
				typeof event.data.completedAt,
				DChrono.TheDate,
				"strict"
			>;

			// Interrompt la lecture.
			return stream.closeEventStream();
		},
	// Enregistrer ne lit rien : consumeEventStream ou itération async démarre la lecture.
	);
	await response.consumeEventStream();
}

/*
text/event-stream active les SSE ; events type noms/data, et chaque événement porte event/data/id/retry.
Content-type de l'événement JSON → data parsé, sinon texte. L'option json-codecs de
x-duplojs-body-options choisit les codecs client, même après reconnexion.
Reconnexion : délai retry reçu, sinon 3000 ms.
*/

/*
onStreamEvent observe start/close/error/beforeRetry/receiveServerEvents. Équivalents globaux :
addStartServerEventHook, addCloseServerEventHook, addErrorServerEventHook,
addBeforeRetryServerEventHook, addReceiveEventServerEventHook.
*/

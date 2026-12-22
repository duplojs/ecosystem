/**
 * @title Consommer des événements SSE et un stream typés.
 *
 * La sélection de la réponse précède la lecture progressive du flux.
 */
import { createHttpClient } from "@duplojs/http/client";
import * as DEither from "@duplojs/lang/either";
import * as DGenerator from "@duplojs/lang/generator";
import type * as DCommon from "@duplojs/lang/common";

type Routes = {
	method: "GET";
	path: "/events";
	responses: {
		code: "200";
		information: "events.open";
		events: {
			progress: { percent: number };
			finished: { id: string };
		};
	};
} | {
	method: "GET";
	path: "/text-stream";
	responses: {
		code: "200";
		information: "text.open";
		flux: string;
	};
};

const client = createHttpClient<Routes>({
	baseUrl: "https://duplo-api.example.com",
});

export async function consumeEvents(onProgress: (percent: number) => void) {
	const result = await client.get("/events").iWantInformation("events.open");

	if (DEither.isLeft(result)) {
		return result;
	}

	const response = DEither.unwrapRight(result);
	response.onReceiveEvent("progress", (event) => {
		type _CheckData = DCommon.ExpectType<
			typeof event.data,
			{ percent: number },
			"strict"
		>;

		onProgress(event.data.percent);
	});
	response.onReceiveEvent("finished", (_event, stream) => {
		stream.closeEventStream();
	});

	// Enregistrer les callbacks ne démarre pas la lecture.
	await response.consumeEventStream();
	return DEither.ok();
}

export async function consumeText(onChunk: (chunk: string) => void) {
	// Cette réponse fournit predicted, x-duplojs-body-options: stream
	// et un content-type text/plain, cohérents avec le contrat flux: string.
	const result = await client.get("/text-stream").iWantInformation("text.open");

	if (DEither.isLeft(result)) {
		return result;
	}

	const response = DEither.unwrapRight(result);
	await DGenerator.asyncReduce(response, false, ({ item, next }) => {
		type _CheckChunk = DCommon.ExpectType<
			typeof item,
			string,
			"strict"
		>;

		onChunk(item);
		return next(false);
	});

	return DEither.ok();
}

/*
SSE : content-type=text/event-stream, contrat responses.events ; onStreamEvent observe le cycle,
closeEventStream ferme la lecture. Stream : x-duplojs-body-options=stream, contrat responses.flux ;
chunks string si content-type contient text, sinon Uint8Array. Un chunk n'est pas forcément un message.
onStream/consumeStream/closeStream proposent la consommation par callbacks.
*/

/*
whenReceiveServerEvent/whenReceiveDataStream attachent les callbacks avant sélection, sans lancer la lecture.
Hooks globaux : démarrage/réception/erreur/fermeture. Le mode Predicted vaut aussi pour les flux ;
le désactiver pour un fournisseur sans marqueur.
*/

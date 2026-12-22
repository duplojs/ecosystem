/**
 * @title PromiseRequest et réponse HTTP
 *
 * Attendre une requête et distinguer réponse reçue et erreur de requête.
 */
import { createHttpClient } from "@duplojs/http/client";
import * as DEither from "@duplojs/lang/either";

const client = createHttpClient({
	baseUrl: "https://api.example.com",
});

const result = await client.get("/health");

if (DEither.isRight(result)) {
	// response.code est une chaîne, response.body est unknown sans contrat.
	const response = DEither.unwrapRight(result);
	// String du statut.
	const status = response.code;
	// Header configuré.
	const information = response.information;
	// unknown sans contrat.
	const body = response.body;
	// Response fetch, utilisable pour un téléchargement.
	const raw = response.raw;
	// Headers.
	const headers = response.headers;
	// Paramètres de cet échange.
	const params = response.requestParams;
	// true si réponse tirée du cache.
	const cached = response.fromCache;
	// raw.ok en dessous de 500, null à partir de 500.
	const ok = response.ok;
// request-error contient error et requestParams.
} else {
	const failure = DEither.unwrapLeft(result);
}

/*
await conserve les réponses HTTP, même 4xx/5xx, en Right<"response"> ; transport,
traitement et parsing peuvent produire Left<"request-error">.
body suit content-type (JSON/texte), vaut undefined pour attachment et contenus non pris en charge.
L'option json-codecs de x-duplojs-body-options choisit jsonCodecs.jsonParse, sinon JSON ordinaire.
*/

/*
predicted teste la présence du header, quelle que soit sa valeur, sans valider le body ni l'authenticité.
Sans marqueur, await conserve la réponse mais les attentes/hooks ciblés la refusent ;
whenNotPredictedResponse l'observe. disabledPredictedMode retire cette exigence pour une API externe.
*/

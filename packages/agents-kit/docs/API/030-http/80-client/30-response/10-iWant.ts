/**
 * @title PromiseRequest.iWant et iSelectExpectedResponseByInformation
 *
 * Sélectionner les réponses acceptées et conserver les refus dans un Either.
 */
import { createHttpClient } from "@duplojs/http/client";
import * as DEither from "@duplojs/lang/either";
import type * as DCommon from "@duplojs/lang/common";

interface Routes {
	method: "GET";
	path: "/profile";
	responses: {
		code: "200";
		information: "profile.found";
		body: { name: string };
	} | {
		code: "401";
		information: "auth.required";
		body: undefined;
	};
}

const client = createHttpClient<Routes>({
	baseUrl: "https://api.example.com",
});

const result = await client
	.get("/profile")
	.iWantInformation("profile.found");

if (DEither.isRight(result)) {
	const response = DEither.unwrapRight(result);

	type CheckBody = DCommon.ExpectType<
		typeof response.body,
		{ name: string },
		"strict"
	>;
}

const selected = await client
	.get("/profile")
	.iSelectExpectedResponseByInformation({
		"profile.found": true,
		"auth.required": false,
	});

/*
iWantInformation/iWantCode acceptent une valeur ou un tableau.
iWantInformationalResponse, iWantSuccessfulResponse, iWantRedirectionResponse,
iWantClientErrorResponse, iWantServerErrorResponse ciblent respectivement 1xx/2xx/3xx/4xx/5xx.
iWantExpectedResponse cible 2xx et 4xx, pas tout le contrat.
*/

/*
iSelectExpectedResponseByInformation exige un choix par information : true → Right<"response"> affiné.
Refus, cas absent ou marqueur predicted manquant en mode actif → Left<"unexpect-response", réponse>.
Erreur de requête → Left<"request-error">. Ces sélections retournent une promesse d'Either :
configurer les réactions de PromiseRequest avant l'attente.
*/

// Accepter plusieurs issues, y compris un refus métier prévu.
const both = await client.get("/profile").iWantInformation(["profile.found", "auth.required"]);
const byCode = await client.get("/profile").iWantCode(["200", "401"]);

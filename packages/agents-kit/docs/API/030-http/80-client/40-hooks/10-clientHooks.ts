/**
 * @title Hooks et intercepteurs
 *
 * Transformer ou observer un échange globalement ou pour une seule requête.
 */
import { createHttpClient } from "@duplojs/http/client";

declare function record(code: string): void;

const client = createHttpClient({
	baseUrl: "https://api.example.com",
});

client.addRequestHook((params) => ({
	...params,
	headers: {
		...params.headers,
		"x-source": "portal",
	},
}));

client.addResponseHook((response) => response);
client.addCodeHook("500", (response) => record(response.code));

const request = client
	.get("/profile")
	.addRequestInterceptor((params) => ({
		...params,
		headers: {
			...params.headers,
			"x-page": "profile",
		},
	}))
	.addResponseInterceptor((response) => response)
	.whenCode("500", (response) => record(response.code));

/*
Hooks client (distincts du serveur) : callbacks locaux avant globaux, dans l'ordre d'enregistrement ;
promesses attendues séquentiellement. Request/Response hooks et intercepteurs retournent la valeur
transformée ; les autres hooks observent. hookParams transporte leur contexte.
*/

/*
Observation : addInformationHook/addCodeHook ; addInformationalResponseTypeHook,
addSuccessfulResponseTypeHook, addRedirectionResponseTypeHook, addClientErrorResponseTypeHook,
addServerErrorResponseTypeHook ; addExpectedResponseHook, addNotPredictedResponseHook, addErrorHook.
when* est local. Après réponse générale : famille → expected (2xx/4xx) → information → code.
En mode Predicted, une réponse non marquée passe seulement par réponse générale → notPredicted.
*/

// Exceptions du cycle des hooks, avec leur requête ; un Left request-error de fetch/parsing
// ne déclenche pas nécessairement ce callback : traiter aussi le résultat de la requête.
client.addErrorHook((error, requestParams) => {
	const cause = error;
	const params = requestParams;
});

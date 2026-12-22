/**
 * @title PromiseRequest.OrThrow
 *
 * Obtenir la réponse sélectionnée ou lever une exception à la frontière finale.
 */
import { createHttpClient } from "@duplojs/http/client";

interface Routes {
	method: "GET";
	path: "/profile";
	responses: {
		code: "200";
		information: "profile.found";
		body: { name: string };
	};
}

const client = createHttpClient<Routes>({
	baseUrl: "https://api.example.com",
});

const profile = await client
	.get("/profile")
	.iWantInformationOrThrow("profile.found");

/*
Déballer la réponse ou lever sur Left :
- iWantInformationOrThrow → UnexpectedInformationResponseError
- iWantCodeOrThrow → UnexpectedCodeResponseError
- iWantInformationalResponseOrThrow, iWantSuccessfulResponseOrThrow, iWantRedirectionResponseOrThrow,
  iWantClientErrorResponseOrThrow, iWantServerErrorResponseOrThrow → UnexpectedResponseTypeError
- iWantExpectedResponseOrThrow, iSelectExpectedResponseByInformationOrThrow → UnexpectedResponseError
*/

/*
error.response conserve la réponse refusée ou le contenu d'erreur de requête.
Préférer Either dans les fonctions réutilisables ; OrThrow décide l'interruption à la frontière finale.
Des exceptions indépendantes restent possibles.
*/

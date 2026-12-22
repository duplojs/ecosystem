/**
 * @title Sélectionner une réponse par information.
 *
 * Accepter le résultat utile et propager les réponses refusées ou les erreurs de requête.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
// Le client et le contrat communs sont dans fixtures/ ; leur initialisation est expliquée dans 10-init.ts.
import { client } from "./fixtures/client";

export async function readUserName(id: string) {
	const response = await DCommon.asyncPipe(
		client.get("/users/{id}", { params: { id } })
			.toEitherByInformation({
				"user.found": true,
				"user.missing": false,
			}),
		DEither.unwrapRight,
	);

	// Le 404 devient unexpect-response. Une erreur de requête reste request-error.
	if (DEither.isLeft(response)) {
		return response;
	}

	type _CheckResponse = DCommon.ExpectType<
		[typeof response.code, typeof response.body],
		["200", { name: string }],
		"strict"
	>;

	return DEither.result("user-name", response.body.name);
}

/*
Sélecteur exhaustif : toute nouvelle information impose un choix. true → Right nommé par l'information ;
false → unexpect-response avec la réponse, request-error → erreur de requête. Le consommateur choisit
les réponses voulues parmi celles prévues par le contrat, puis conserve réussites et refus sous Either.
Par code : 60-by-code.ts ; marqueur : ../../02-server/20-http/70-predicted-responses.ts.
*/

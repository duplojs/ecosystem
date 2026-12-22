/**
 * @title Sélectionner les réponses par code HTTP.
 *
 * Accepter plusieurs statuts et traiter leurs résultats avec Either.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
// Le client et le contrat communs sont dans fixtures/ ; leur initialisation est expliquée dans 10-init.ts.
import { client } from "./fixtures/client";

export async function readUserLabel(id: string) {
	// Ici le 404 est aussi un résultat utile au traitement.
	const result = await client.get("/users/{id}", { params: { id } })
		.toEitherByCode({
			200: true,
			404: true,
		});

	if (DEither.isLeft(result)) {
		return result;
	}

	return DCommon.pipe(
		result,
		DEither.matchInformation({
			"response-200": ({ body }) => {
				type _CheckBody = DCommon.ExpectType<
					typeof body,
					{ name: string },
					"strict"
				>;
				return DEither.result("user-label", body.name);
			},
			"response-404": ({ body }) => DEither.result("user-label", body.message),
		}),
	);
}

// Pour exiger uniquement le statut 200, iWantCode retourne directement le Either sélectionné.
export function requireUser(id: string) {
	return client.get("/users/{id}", { params: { id } })
		.iWantCode("200");
}

/*
toEitherByCode exige un choix par code et nomme chaque Right response-<code>.
Un code rejeté reste dans unexpect-response, sans être renommé response-<code>.
iWantCode conserve au contraire le nom response pour la réponse acceptée.
Les sélections s'appliquent après les hooks locaux, avant de consommer le résultat.
*/

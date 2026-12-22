/**
 * @title Vérifier une entrée avec un checker.
 *
 * Déclarer des résultats nommés, sélectionner celui attendu et répondre en cas de refus.
 */
import { useCheckerBuilder, useRouteBuilder } from "@duplojs/http";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DString from "@duplojs/lang/string";
import { UserName } from "../fixtures/user";

/*
Le checker décrit les issues de l'opération, sans choisir leur statut HTTP.
Une autre route peut accepter name.reserved ou produire une autre réponse.
La fixture ../fixtures/user-lookup.ts adapte un Maybe applicatif en résultats nommés.
Son interprétation peut différer selon la route ; voir 50-authentication.ts.
*/
export const availableUserName = useCheckerBuilder()
	.handler((name: UserName, { output }) => {
		if (DString.test(name, /^admin$/)) {
			return output("name.reserved", name);
		}

		return output("name.available", name);
	});

/*
check calcule input depuis le floor ; result choisit l'issue qui autorise la suite.
indexing ajoute sa valeur au floor. otherwise reçoit response, floor et result
(les issues non retenues) et termine le flux avec sa réponse.
POST /users/check-name avec { "name": "Alice" } ou { "name": "admin" }.
*/
export const checkedNameRoute = useRouteBuilder("POST", "/users/check-name")
	.extract({ body: DDataStructure.object({ name: UserName }) })
	.check(availableUserName, {
		input: ({ body }) => body.name,
		result: "name.available",
		otherwise: ({ response }) => response.conflict("name.reserved"),
		indexing: "availableName",
	})
	.handler(({ availableName }, { response }) => response.ok("name.accepted", availableName));

/**
 * @title Appliquer un checker avec un preset.
 *
 * Réutiliser la sélection du résultat et sa réponse de refus sans les répéter dans chaque route.
 */
import { createPresetChecker, useRouteBuilder } from "@duplojs/http";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import { availableUserName } from "./10-checker";
import { UserName } from "../fixtures/user";

/*
Le preset partage une interprétation, tandis que le checker partage l'opération.
otherwise reçoit response et le résultat non retenu, sans floor de la route appelante.
indexing fixe ici la clé commune ; un appel peut choisir une autre indexation locale.
Préférer cette politique partagée à plusieurs cut répétant le contrôle et le refus.
*/
export const requireAvailableName = createPresetChecker(availableUserName, {
	result: "name.available",
	otherwise: ({ response }) => response.conflict("name.reserved"),
})
	.indexing("availableName");

// Même vérification que /users/check-name, avec le résultat attendu et le refus déjà configurés.
export const presetNameRoute = useRouteBuilder("POST", "/users/check-name-with-preset")
	.extract({ body: DDataStructure.object({ name: UserName }) })
	.presetCheck(requireAvailableName, ({ body }) => body.name)
	.handler(({ availableName }, { response }) => response.ok("name.accepted", availableName));

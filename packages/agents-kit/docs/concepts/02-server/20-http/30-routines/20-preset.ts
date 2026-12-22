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
Le preset porte la sélection et le refus HTTP habituels d'un checker, utilisables dès une première
route : par exemple « entité trouvée, sinon 404 » dans ../fixtures/user-lookup.ts.
presetCheck applique cette interprétation partagée ; check exprime une interprétation locale.
otherwise reçoit response et le résultat non retenu, sans floor de la route appelante.
L'indexation appartient au point d'usage dans la route ou le process : indexing y rend visible
la clé qui reçoit la valeur dans le floor.
*/
export const requireAvailableName = createPresetChecker(availableUserName, {
	result: "name.available",
	otherwise: ({ response }) => response.conflict("name.reserved"),
});

// Même vérification que /users/check-name, avec le résultat attendu et le refus déjà configurés.
export const presetNameRoute = useRouteBuilder("POST", "/users/check-name-with-preset")
	.extract({ body: DDataStructure.object({ name: UserName }) })
	.presetCheck(requireAvailableName.indexing("availableName"), ({ body }) => body.name)
	.handler(({ availableName }, { response }) => response.ok("name.accepted", availableName));

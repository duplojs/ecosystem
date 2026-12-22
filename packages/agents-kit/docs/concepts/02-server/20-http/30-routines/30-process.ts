/**
 * @title Réutiliser des étapes avec un process.
 *
 * Extraire et vérifier une entrée, exporter la donnée retenue et l'importer dans une route.
 */
import { useProcessBuilder, useRouteBuilder } from "@duplojs/http";
import type * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import type * as DModeling from "@duplojs/lang/modeling";
import type * as DString from "@duplojs/lang/string";
import { UserName } from "../fixtures/user";
import { requireAvailableName } from "./20-preset";

/*
Le floor du process est local : il ne reçoit pas implicitement celui de la route.
exports déclare les données disponibles ; exec n'en importe que les clés demandées.
Les autres données internes restent locales. Une réponse émise par une étape
arrête le flux appelant ; les exports ne sont disponibles qu'après réussite.
Pour paramétrer la séquence, voir ../../../../API/030-http/40-process/10-useProcessBuilder.ts.
*/
export const availableNameProcess = useProcessBuilder()
	.extract({ body: DDataStructure.object({ name: UserName }) })
	.presetCheck(requireAvailableName.indexing("availableName"), ({ body }) => body.name)
	.exports(["availableName"]);

// POST /users/check-name-with-process avec { "name": "Alice" } en JSON.
export const processNameRoute = useRouteBuilder("POST", "/users/check-name-with-process")
	.exec(availableNameProcess, { imports: ["availableName"] })
	.handler((floor, { response }) => {
		type _CheckFloor = DCommon.ExpectType<
			typeof floor,
			{ availableName: string & DModeling.NewType<"UserName", DString.MinCharacters<3>> },
			"strict"
		>;

		return response.ok("name.accepted", floor.availableName);
	});

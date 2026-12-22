/**
 * @title Appliquer un process à plusieurs routes avec un preflight.
 *
 * Préparer un builder commun puis le réutiliser pour déclarer plusieurs routes.
 */
import { usePreflightBuilder } from "@duplojs/http";
import type * as DCommon from "@duplojs/lang/common";
import type * as DModeling from "@duplojs/lang/modeling";
import type * as DString from "@duplojs/lang/string";
import { availableNameProcess } from "./30-process";

// Le preflight préfixe une famille de routes par les process communs.
// Leur exécution précède les extractions et traitements propres à chaque route.
// Une route utilisant directement useRouteBuilder ne reçoit pas cette politique.
export const useAvailableNameRouteBuilder = usePreflightBuilder()
	.exec(availableNameProcess, { imports: ["availableName"] })
	.useRouteBuilder;

// Le process s'exécute avant les étapes propres à chacune de ces routes.
// POST /users/preflight-name avec { "name": "Alice" } en JSON.
export const preflightNameRoute = useAvailableNameRouteBuilder("POST", "/users/preflight-name")
	.handler((floor, { response }) => {
		type _CheckFloor = DCommon.ExpectType<
			typeof floor,
			{ availableName: string & DModeling.NewType<"UserName", DString.MinCharacters<3>> },
			"strict"
		>;

		return response.ok("name.accepted", floor.availableName);
	});

// Même builder, autre route : aucun exec ni contrôle du nom à répéter.
export const preflightGreetingRoute = useAvailableNameRouteBuilder("POST", "/users/preflight-greeting")
	.handler(({ availableName }, { response }) => response.ok("user.greeted", `Hello ${availableName}!`));

/**
 * @title Enrichir le floor et adapter les résultats applicatifs.
 *
 * Préparer les préconditions, traduire les refus en HTTP et transmettre les garanties au handler.
 */
import { useRouteBuilder } from "@duplojs/http";
import type * as DCommon from "@duplojs/lang/common";
import type * as DString from "@duplojs/lang/string";
import * as DEither from "@duplojs/lang/either";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import { requireExistingUser, type User } from "./fixtures/user-lookup";

/*
La route adapte l'application selon ../../05-type-driven-design/04-infrastructure/10-implementation.md.
Les checkers et presets portent les steps de recherche : 30-routines/10-checker.ts et 30-routines/20-preset.ts.
cut couvre les adaptations locales ; response interrompt, output enrichit le floor.
*/
useRouteBuilder("POST", "/users/{userId}/confirm-email")
	.extract({
		params: {
			userId: DDataStructure.string([DDataStructure.uuid()]),
		},
		body: {
			email: DDataStructure.string([DDataStructure.email()]),
		},
	})
	.presetCheck(requireExistingUser.indexing("user"), ({ userId }) => userId)
	.cut(
		({ user, email }, { response, output }) => {
			if (user.email !== email) {
				return response.conflict("user.emailConfirmation.mismatch");
			}

			return output({ confirmedUser: user });
		},
	)
	.handler(
		({ confirmedUser }, { response }) => {
			type _CheckUser = DCommon.ExpectType<
				typeof confirmedUser,
				{
					readonly id: string & DString.Uuid;
					readonly name: string;
					readonly email: string & DString.Email;
				},
				"strict"
			>;

			return response.ok("user.emailConfirmed", confirmedUser);
		},
	);

/*
output ajoute/remplace les clés : préserver celles encore utiles, sans valeur brute ni relecture de requête.
Les garanties du floor dispensent de gardes d'absence redondantes. Le handler peut appeler un traitement
aux préconditions établies, sans orchestrer le métier. Ses helpers couvrent tous les statuts ; cut/otherwise
seulement 4xx et internalServerError. Ils ne valident ni ne filtrent le body.
*/

// Le use case résolu porte la règle de modification ; cut en adapte seulement les résultats.
declare function renameUser(user: User, name: string): Promise<
	DEither.Result<"user-renamed", User> | DEither.Left<"rename-denied", undefined>
>;

export const renameUserRoute = useRouteBuilder("PATCH", "/users/{userId}/name")
	.extract({
		params: { userId: DDataStructure.string([DDataStructure.uuid()]) },
		body: DDataStructure.object({ name: DDataStructure.string([DDataStructure.minCharacters(3)]) }),
	})
	.presetCheck(requireExistingUser.indexing("user"), ({ userId }) => userId)
	.cut(async({ user, body }, { response, output }) => DEither.matchInformation(
		await renameUser(user, body.name),
		{
			"user-renamed": (updatedUser) => output({ updatedUser }),
			"rename-denied": () => response.conflict("user.renameDenied"),
		},
	))
	.handler(({ updatedUser }, { response }) => response.ok("user.renamed", updatedUser));

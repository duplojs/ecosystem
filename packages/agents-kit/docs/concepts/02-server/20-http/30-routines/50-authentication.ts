/**
 * @title Assembler un flux d’authentification
 *
 * Adapter une recherche applicative et réutiliser ses garanties dans un process et un preflight.
 */
import { usePreflightBuilder, useProcessBuilder, useRouteBuilder } from "@duplojs/http";
import * as DEither from "@duplojs/lang/either";
import * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DObject from "@duplojs/lang/object";
import { userExist, type User } from "../fixtures/user-lookup";

// Contrat de vérification à raccorder à l'application avant exécution.
declare function checkToken(token: string): DEither.Success<User> | DEither.Fail;

/*
Les mécanismes isolés sont expliqués dans 10-checker.ts, 20-preset.ts,
30-process.ts et 40-preflight.ts. Ici, ils adaptent une application existante.
Un `process` réutilise une séquence complète de steps.
Son `floor` reste local : seules les données déclarées avec `exports` sortent.
*/
export const authenticationProcess = useProcessBuilder()
	.extract({
		headers: {
			authorization: DDataStructure.string(),
		},
	})
	.cut(
		({ authorization }, { response, output }) => DCommon.pipe(
			authorization,
			checkToken,
			DEither.whenIsRightOtherwise(
				(user) => output({
					authenticatedUserId: user.id,
				}),
				() => response.unauthorized("token.invalid"),
			),
		),
	)
	.check(
		userExist,
		{
			input: DObject.getProperty("authenticatedUserId"),
			result: "user.find",
			otherwise: ({ response }) => response.notFound("token.user.notfound"),
			indexing: "user",
		},
	)
	.exports(["user"]);

// `exec` insère l'exécution du process dans le flux courant.
useRouteBuilder("GET", "/some-action")
	.exec(
		authenticationProcess,
		{
			imports: ["user"],
		},
	)
	.handler(
		({ user }, { response }) => response.ok(
			"some-information.send",
			user,
		),
	);

// Un preflight préfixe un builder par un process récurrent.
export const useAuthenticatedRouteBuilder = usePreflightBuilder()
	.exec(
		authenticationProcess,
		{
			imports: ["user"],
		},
	)
	.useRouteBuilder;

useAuthenticatedRouteBuilder("GET", "/some-action")
	.handler(
		({ user }, { response }) => response.ok(
			"some-information.send",
			user,
		),
	);

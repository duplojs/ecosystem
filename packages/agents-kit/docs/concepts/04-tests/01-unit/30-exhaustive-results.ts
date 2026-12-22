/**
 * @title Surveiller les issues d'un contrat dans les tests.
 *
 * Garder l'union inférée complète et faire échouer le test sur une information exclue.
 */
import type * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import { describe, expect, it } from "vitest";
import { findUserByEmail } from "./fixtures/find-user";

describe("findUserByEmail contract", () => {
	it("selects from the full inferred result", () => {
		const result = findUserByEmail("jane@duplo.dev");
		const user = DEither.unwrapSelectionOrThrow(result, {
			"user.found": true,
			"user.notfound": false,
			error: false,
		});

		expect(user).toStrictEqual({
			id: 1,
			email: "jane@duplo.dev",
		});
		type _CheckUser = DCommon.ExpectType<
			typeof user,
			{
				id: number;
				email: string;
			},
			"strict"
		>;
	});

	it("fails on an excluded information", () => {
		expect(() => DEither.unwrapSelectionOrThrow(findUserByEmail("missing@duplo.dev"), {
			"user.found": true,
			"user.notfound": false,
			error: false,
		})).toThrow(DEither.HasNotSelectedInformationError);
	});

	it("checks the error payload", () => {
		const error = DEither.unwrapByInformationOrThrow(findUserByEmail(""), "error");
		expect(error).toBeInstanceOf(Error);
		expect(error.message).toBe("Email is required");
	});
});

/*
Le contrôle TypeScript exige une clé par information (booléen littéral), sans clé étrangère.
Ne pas filtrer le résultat ni réécrire une union réduite avant la sélection : une nouvelle issue
inférée doit rendre ce sélecteur incomplet. Plusieurs true donnent l'union des valeurs acceptées.
Une évolution de payload/erreur demande aussi une assertion de valeur et de type, pas une nouvelle clé.
*/

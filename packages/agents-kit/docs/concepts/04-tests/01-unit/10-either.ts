/**
 * @title Tester un résultat Either
 *
 * Vérification des branches, des valeurs et du typage d’un contrat Either.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import { findUserByEmail } from "./fixtures/find-user";

// Ces déclarations rendent l’exemple indépendant du runner ; utiliser les assertions du projet.
declare const describe: (title: string, body: () => void) => void;
declare const it: (title: string, body: () => void | Promise<void>) => void;
declare const expect: (value: unknown) => {
	toBe(expected: unknown): void;
	toStrictEqual(expected: unknown): void;
};

interface User {
	id: number;
	email: string;
}

/*
L'unwrap exprime la branche attendue avant l'assertion sur la donnée.
`unwrapByInformationOrThrow` sélectionne l’information visée et extrait sa
valeur. Une information différente provoque une exception et fait échouer le test.
L’assertion vérifie ensuite la donnée ; `ExpectType` vérifie son type à la compilation.
*/
describe("findUserByEmail", () => {
	it("returns the found user", () => {
		const result = findUserByEmail("jane@duplo.dev");

		const user = DEither.unwrapByInformationOrThrow(
			result,
			"user.found",
		);

		expect(user).toStrictEqual({
			id: 1,
			email: "jane@duplo.dev",
		});

		type _CheckUser = DCommon.ExpectType<
			typeof user,
			User,
			"strict"
		>;
	});

	it("returns the not found email", () => {
		const result = findUserByEmail("missing@duplo.dev");

		const email = DEither.unwrapByInformationOrThrow(
			result,
			"user.notfound",
		);

		expect(email).toBe("missing@duplo.dev");
	});
});

// La sélection rend explicites les branches acceptées par ce test.
// `unwrapSelectionOrThrow` lève aussi une exception si le résultat appartient
// à une branche exclue, ici `error`.
describe("findUserByEmail selection", () => {
	it("accepts only the business results handled by this test", () => {
		const result = findUserByEmail("jane@duplo.dev");

		const value = DEither.unwrapSelectionOrThrow(
			result,
			{
				"user.found": true,
				"user.notfound": true,
				error: false,
			},
		);

		type _CheckValue = DCommon.ExpectType<
			typeof value,
			User | string,
			"strict"
		>;

		if (typeof value === "string") {
			expect(value).toBe("jane@duplo.dev");
		} else {
			expect(value).toStrictEqual({
				id: 1,
				email: "jane@duplo.dev",
			});
		}
	});
});

// `DEither.expect` matérialise dans le type qu'une valeur est déjà un `Either`.
describe("DEither.expect", () => {
	it("keeps the exact either type", () => {
		const input = DEither.success(42);
		const result = DEither.expect(input);

		expect(result).toBe(input);

		type _CheckResult = DCommon.ExpectType<
			typeof result,
			DEither.Success<42>,
			"strict"
		>;

		// @ts-expect-error input must be an Either
		DEither.expect("plain value");
	});
});

// Tester une API curifiée dans son contexte réel conserve l'inférence utile.
describe("curried Either helpers", () => {
	it("preserves inference in a pipe", () => {
		const result = DCommon.pipe(
			findUserByEmail("jane@duplo.dev"),
			DEither.unwrapByInformationOrThrow("user.found"),
		);

		expect(result.email).toBe("jane@duplo.dev");

		type _CheckResult = DCommon.ExpectType<
			typeof result,
			User,
			"strict"
		>;
	});
});

/*
OrThrow interrompt le test sur une issue inattendue, sans changer le contrat applicatif.
Toujours vérifier la valeur extraite : une assertion dans un if non exécuté ne prouve rien.
unwrapRightOrThrow/unwrapLeftOrThrow conviennent si seul le côté compte ; expect ne valide rien au runtime.
Pour surveiller les nouvelles informations d'un contrat : 30-exhaustive-results.ts.
*/

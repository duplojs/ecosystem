/**
 * @title Conversion des absences et exceptions en résultats.
 *
 * Distinguer les refus prévisibles des défaillances d'environnement et adapter les absences ou exceptions en résultats.
 */
import * as DEither from "@duplojs/lang/either";
import * as DCommon from "@duplojs/lang/common";

/*
Donnée invalide, absence ou refus prévisible (même technique) : retourner un Either.
Une défaillance imprévue déjà levée par le runtime ou une dépendance remonte implicitement.
Les fonctions réutilisables n'ajoutent pas de throw ; throw/OrThrow appartient à la
consommation finale. La rareté, le coût de propagation ou l'origine externe ne changent pas ce choix.
*/

// Maybe représente une présence ou une absence : Some<Value> est un Right, None est un Left.
// toMaybe convertit null et undefined en None et les valeurs présentes en Some.
// Un Either déjà construit est transmis tel quel.

declare function someFunction(): string | number | null | undefined;

const resultToMaybe = DEither.toMaybe(someFunction());
type _CheckResultToMaybeLine29 = DCommon.ExpectType<
	typeof resultToMaybe,
	DEither.None | DEither.Some<string> | DEither.Some<number>,
	"strict"
>;

interface User {
	name: string;
}
declare function findUser(): DEither.Maybe<User>;

// Une transformation sur Some reçoit le User ; None est transmis sans exécuter la callback.
const userName = DCommon.pipe(
	findUser(),
	DEither.whenIsRight((user) => DEither.success(user.name)),
);
type _CheckUserName = DCommon.ExpectType<typeof userName, DEither.None | DEither.Success<string>, "strict">;

/*
Adapter un refus prévisible levé avec safeCallback : valeur brute → SafeCallbackSuccess,
Either conservé, exception → SafeCallbackError (valeur unknown). La capture est large : distinguer
le refus documenté d'une cause technique, conservée jusqu'à la consommation finale,
sans la requalifier en refus métier ni la relancer dans l'adaptateur.
*/
const resultSafeCallback = DEither.safeCallback(
	() => "test" as const,
);
type _CheckSafeCallback = DCommon.ExpectType<
	typeof resultSafeCallback,
	DEither.SafeCallbackError | DEither.SafeCallbackSuccess<"test">,
	"strict"
>;
// asyncSafeCallback capture aussi les rejets et retourne toujours une Promise de résultat.
declare function loadValue(): Promise<string>;
const asyncSafeResult = DEither.asyncSafeCallback(loadValue);
type _CheckAsyncSafeResult = DCommon.ExpectType<
	typeof asyncSafeResult,
	Promise<DEither.SafeCallbackError | DEither.SafeCallbackSuccess<string>>,
	"strict"
>;

// safeCallback gère aussi les promesses, mais une exception synchrone peut produire
// directement un Left : préférer asyncSafeCallback pour un retour toujours asynchrone.

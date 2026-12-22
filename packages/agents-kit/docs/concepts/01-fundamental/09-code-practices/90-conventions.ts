/**
 * @title Conventions des traitements TypeScript.
 *
 * Employer les API publiques DuploJS, préserver l'inférence et isoler les effets.
 */
import * as DArray from "@duplojs/lang/array";
import type * as DCommon from "@duplojs/lang/common";
import * as DString from "@duplojs/lang/string";

// Importer le sous-export avec son namespace long ; les exports nommés restent nommés (HTTP, TESTImplementation…).
// Réutiliser l'équivalent DuploJS avant une API native, tierce ou un helper local, y compris dans les tests.
export function normalizeNames(names: readonly string[]) {
	return DArray.map(names, DString.trim);
}

type _CheckNames = DCommon.ExpectType<
	ReturnType<typeof normalizeNames>,
	readonly (string & DString.Trimmed)[],
	"strict"
>;

/*
Fonctions pures et valeurs immuables : isoler les interactions avec l'environnement.
Laisser inférer valeurs et retours ; annoter le retour d'une implémentation seulement pour une récursivité.
Les signatures d'interfaces et declare function décrivent, elles, des contrats.
*/

// Transformer/sélectionner : map/filter ; accumuler ou répéter : 30-for-loops.ts et 40-while-loops.ts.
// Ne pas écrire de boucles impératives for/while et variantes ; choisir la primitive selon l'intention.
// Conserver les garanties établies ; ni as, ni !, ni un helper ne fabriquent une preuve manquante.

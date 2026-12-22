/**
 * @title DContainer.createStack
 *
 * Créer une pile mutable retirant les valeurs dans l'ordre inverse de leur ajout.
 */
import * as DArray from "@duplojs/lang/array";
import type * as DCommon from "@duplojs/lang/common";
import * as DContainer from "@duplojs/lang/container";

const empty = DContainer.createStack<number>();
// pop retourne undefined lorsque la pile est vide.
const missing = empty.pop();

type _CheckEmpty = DCommon.ExpectType<
	typeof empty,
	DContainer.Stack<number>,
	"strict"
>;

type _CheckMissing = DCommon.ExpectType<
	typeof missing,
	number | undefined,
	"strict"
>;

// L'itérable initial est copié en conservant son ordre et ses doublons.
const stack = DContainer.createStack([1, 2, 2]);
// push retourne la nouvelle longueur : 5.
const length = stack.push(3, 4);
// Le parcours produit [1, 2, 2, 3, 4] sans vider la pile.
const values = DArray.from(stack);
// pop retire 4 ; la longueur devient 4.
const last = stack.pop();

type _CheckStack = DCommon.ExpectType<
	typeof stack,
	DContainer.Stack<number>,
	"strict"
>;

type _CheckLength = DCommon.ExpectType<
	typeof length,
	number,
	"strict"
>;

type _CheckValues = DCommon.ExpectType<
	typeof values,
	readonly number[],
	"strict"
>;

type _CheckLast = DCommon.ExpectType<
	typeof last,
	number | undefined,
	"strict"
>;

// clear vide la pile, qui peut ensuite être réutilisée.
const cleared = stack.clear();
stack.push(5);

type _CheckCleared = DCommon.ExpectType<
	typeof cleared,
	void,
	"strict"
>;

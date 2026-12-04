/**
 * @title DContainer.createCell
 *
 * Créer une cellule mutable contenant une valeur remplaçable.
 */
import type * as DCommon from "@duplojs/lang/common";
import * as DContainer from "@duplojs/lang/container";

// Sans valeur initiale, la cellule contient undefined et accepte ensuite un nombre ou undefined.
const pending = DContainer.createCell<number>();

type _CheckPending = DCommon.ExpectType<
	typeof pending,
	DContainer.Cell<number | undefined>,
	"strict"
>;

pending.set(42);
pending.set(undefined);

// Le type de la valeur initiale détermine les valeurs acceptées par set.
const count = DContainer.createCell(1);
const result = count.set(2);
// La valeur courante est 2.
const value = count.value;

type _CheckCount = DCommon.ExpectType<
	typeof count,
	DContainer.Cell<number>,
	"strict"
>;

type _CheckResult = DCommon.ExpectType<
	typeof result,
	void,
	"strict"
>;

type _CheckValue = DCommon.ExpectType<
	typeof value,
	number,
	"strict"
>;

// La vue en lecture seule observe les mises à jour sans exposer set.
const readonlyCount: DContainer.ReadonlyCell<number | string> = count;
count.set(3);
// La vue contient désormais 3.
const current = readonlyCount.value;

type _CheckCurrent = DCommon.ExpectType<
	typeof current,
	number | string,
	"strict"
>;

// @ts-expect-error Élargir une cellule mutable autoriserait des écritures incompatibles.
const widened: DContainer.Cell<number | string> = count;

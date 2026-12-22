/**
 * @title Remplacer les boucles for selon leur intention.
 *
 * Transformer, accumuler avec poursuite ou arrêt, et répéter sans collection.
 */
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DGenerator from "@duplojs/lang/generator";
import * as DNumber from "@duplojs/lang/number";
import * as DString from "@duplojs/lang/string";

// Un nouvel élément par élément d'entrée : map suffit, sans accumulateur.
export const names = DArray.map([" Alice ", " Bob "], DString.trim);

type _CheckNames = DCommon.ExpectType<
	typeof names,
	readonly (string & DString.Trimmed)[],
	"strict"
>;

// reduceFrom fixe le type de l'état initial, retourné aussi si la source est vide.
function summarizeAmounts(amounts: readonly number[]) {
	return DCommon.pipe(
		amounts,
		DArray.reduce(
			DArray.reduceFrom<{
				total: number;
				accepted: number;
			}>({
				total: 0,
				accepted: 0,
			}),
			({ element, lastValue, next, exit }) => {
				if (DNumber.lessThan(element, 0)) {
					// Comme break, avec un résultat dont le type peut différer de l'accumulateur.
					return exit("negative-amount");
				}

				if (DNumber.lessThanOrEqual(element, 0)) {
					// Comme continue : conserver l'état et passer à l'élément suivant.
					return next(lastValue);
				}

				// Transmettre l'état mis à jour au prochain tour, sans mutation.
				return next({
					total: DNumber.sum([lastValue.total, element]),
					accepted: DNumber.sum([lastValue.accepted, 1]),
				});
			},
		),
	);
}

export const completed = summarizeAmounts([2, 0, 4]);
export const stopped = summarizeAmounts([2, 0, 4, -1, 100]);

// completed vaut { total: 6, accepted: 2 }. stopped vaut "negative-amount".
// Zéro conserve l'état courant. Le montant 100 après la sortie n'est pas traité.
// Contrairement au reduce natif, exit arrête le parcours et enrichit le type de sortie.
type _CheckSummary = DCommon.ExpectType<
	typeof completed,
	| {
		total: number;
		accepted: number;
	}
	| string,
	"strict"
>;

function *amounts() {
	yield 2;
	yield 4;
	yield 6;
}

// Pour un Iterable, mêmes next/exit, mais l'élément se nomme item.
// Un état structuré se déclare ici avec DGenerator.reduceFrom<Type>(valeur).
export const iteratorTotal = DCommon.pipe(
	amounts(),
	DGenerator.reduce(
		0,
		({ item, lastValue, next }) => next(
			DNumber.sum([lastValue, item]),
		),
	),
);

type _CheckIteratorTotal = DCommon.ExpectType<
	typeof iteratorTotal,
	number,
	"strict"
>;

async function *asyncAmounts() {
	await DCommon.timeout();
	yield 2;
	yield 4;
	yield 6;
}

// asyncReduce accepte aussi les tableaux et attend chaque callback si elle est asynchrone.
export const asynchronousTotal = await DCommon.asyncPipe(
	asyncAmounts(),
	DGenerator.asyncReduce(
		0,
		({ item, lastValue, next }) => next(
			DNumber.sum([lastValue, item]),
		),
	),
);

type _CheckAsynchronousTotal = DCommon.ExpectType<
	typeof asynchronousTotal,
	number,
	"strict"
>;

// loop et ses variantes conviennent lorsqu'aucune fonction dédiée ne répond au besoin.
// Trouver le premier compteur dont le double atteint six, sans collection.
export const countAtThreshold = DCommon.loop(
	({ count, next, exit }) => {
		const doubled = DNumber.sum([count, count]);
		if (DNumber.greaterThanOrEqual(doubled, 6)) {
			return exit(count);
		}

		return next();
	},
);

type _CheckCountAtThreshold = DCommon.ExpectType<
	typeof countAtThreshold,
	number,
	"strict"
>;

// Sans collection, loopAccumulator fait circuler l'état via next.
// count commence à zéro : on cumule 0, 1, 2 et 3, puis exit retourne 6.
export const counterTotal = DCommon.loopAccumulator(
	0,
	({ count, accumulator, next, exit }) => {
		if (DNumber.greaterThanOrEqual(count, 4)) {
			return exit(accumulator);
		}

		return next(DNumber.sum([accumulator, count]));
	},
);

type _CheckCounterTotal = DCommon.ExpectType<
	typeof counterTotal,
	number,
	"strict"
>;

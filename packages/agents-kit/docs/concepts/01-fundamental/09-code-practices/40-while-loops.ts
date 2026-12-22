/**
 * @title Remplacer les boucles while.
 *
 * Répéter jusqu'à une condition d'arrêt, faire circuler un état ou produire une séquence.
 */
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DGenerator from "@duplojs/lang/generator";
import * as DNumber from "@duplojs/lang/number";

/*
loop et ses variantes conviennent lorsqu'aucune fonction dédiée ne répond au besoin.
Une condition vérifiée avant le traitement correspond à while ; après, à do...while.
loop fournit count depuis zéro ; next() poursuit sans transmettre son argument au prochain tour.
exit(valeur) retourne le résultat ; loopAccumulator fait circuler un état entre les tours.
*/
export function countUntilReady(isReady: () => boolean) {
	return DCommon.loop(
		({ count, next, exit }) => {
			if (isReady()) {
				return exit(count);
			}

			return next();
		},
	);
}

type _CheckCount = DCommon.ExpectType<
	ReturnType<typeof countUntilReady>,
	number,
	"strict"
>;

// Contrairement à loop, loopAccumulator transmet à chaque tour la valeur de next.
export const reachedValue = DCommon.loopAccumulator(
	1,
	({ accumulator, next, exit }) => {
		if (DNumber.greaterThanOrEqual(accumulator, 8)) {
			return exit(accumulator);
		}

		return next(DNumber.sum([accumulator, accumulator]));
	},
);

type _CheckReachedValue = DCommon.ExpectType<
	typeof reachedValue,
	number & DNumber.GreaterThanOrEqual<8>,
	"strict"
>;

// Pour un état structuré, utiliser DCommon.loopAccumulatorFrom<Type>(valeur).
// asyncLoop et asyncLoopAccumulator attendent leur callback à chaque tour.

// Pour produire des valeurs, les variantes DGenerator.loop et loopAccumulator émettent
// les sorties de next et exit. Les versions async attendent aussi les traitements.
export async function collectRunningTotals(readBatchSize: (index: number) => Promise<number>) {
	return DCommon.asyncPipe(
		DGenerator.asyncLoopAccumulator(
			0,
			async({ count, accumulator, next, exit }) => {
				const size = await readBatchSize(count);
				if (DCommon.equal(size, 0)) {
					// Aucun élément ajouté pour le lot vide qui termine la lecture.
					return exit();
				}

				const total = DNumber.sum([accumulator, size]);
				// Premier argument : nouvel état. Arguments suivants : valeurs à émettre.
				return next(total, total);
			},
		),
		DArray.from,
	);
}

type _CheckRunningTotals = DCommon.ExpectType<
	Awaited<ReturnType<typeof collectRunningTotals>>,
	readonly number[],
	"strict"
>;

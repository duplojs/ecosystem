/**
 * @title Déclarer directement les valeurs dont les garanties sont connues.
 *
 * Privilégier les déclarations sûres pour les constantes et les API qui fournissent les contraintes attendues.
 */
import * as DChrono from "@duplojs/lang/chrono";
import * as DCommon from "@duplojs/lang/common";
import type * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";

// Les déclarations sûres du domaine établissent les garanties depuis les valeurs connues.
// declarePath vérifie le littéral dans les types, sans validation ni normalisation runtime.
export const configPath = DPath.declarePath("resources/config.json");
export const releaseDate = DChrono.createDate("2026-09-30");
export const timeout = DChrono.createTime(2, "hour");

type _CheckDeclarations = DCommon.ExpectType<
	[typeof configPath, typeof releaseDate, typeof timeout],
	["resources/config.json" & DPath.Path, DChrono.TheDate, DChrono.TheTime],
	"strict"
>;

// Une simple string ou un number ne prouve pas les garanties nécessaires.
// Ces formes d'appel vérifient les valeurs au runtime et retournent des Either à traiter ou propager.
export function createRuntimeValues(pathInput: string, dateInput: string, timeInput: number) {
	return {
		path: DCommon.pipe(
			pathInput,
			DPath.create,
		),
		date: DCommon.pipe(
			dateInput,
			(value) => DChrono.createDate({ value }),
		),
		time: DCommon.pipe(
			timeInput,
			DChrono.createTime,
		),
	};
}

type _CheckRuntimeValues = DCommon.ExpectType<
	ReturnType<typeof createRuntimeValues>,
	{
		path: DEither.Success<string & DPath.Path> | DEither.Left<"create-path-error", string>;
		date: DChrono.MayBeDate;
		time: DChrono.MayBeTime;
	},
	"strict"
>;

// Pour les chemins du module et leur résolution, voir
// ../../02-server/30-environment/30-process.ts.

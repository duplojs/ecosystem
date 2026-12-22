/**
 * @title Manipuler les fichiers et leurs erreurs.
 *
 * Lire, écrire et lister avec les fonctions serveur, puis traiter les causes techniques conservées dans les Either.
 */
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DPattern from "@duplojs/lang/pattern";
import * as DString from "@duplojs/lang/string";
import * as DSFile from "@duplojs/server/file";

// Les opérations de fichiers sont disponibles dans @duplojs/server/file.
export function saveReport(directory: string & DPath.Path, text: string) {
	const path = DPath.resolveRelative([directory, DPath.declarePath("report.txt")]);

	return DCommon.asyncPipe(
		DEither.rightAsyncPipe(
			DSFile.ensureDirectory(directory),
			() => DSFile.writeTextFile(path, text),
			() => DSFile.readTextFile(path),
		),
		// Un seul Left regroupe les erreurs possibles, chacune conservant son identifiant et sa cause.
		DEither.whenIsLeft((error) => DEither.left("report-error", error)),
	);
}

type _CheckReport = DCommon.ExpectType<
	Awaited<ReturnType<typeof saveReport>>,
	| DEither.Right<"file-system-read-text-file", string>
	| DEither.Left<"report-error", DSFile.EnsureDirectoryErrors | DSFile.WriteTextFileErrors | DSFile.ReadTextFileErrors>,
	"strict"
>;

export function listTextPaths(directory: string & DPath.Path) {
	return DEither.rightAsyncPipe(
		DSFile.readDirectory(directory, {
			recursive: true,
			absolute: true,
		}),
		DArray.filter(DString.endsWith(".txt")),
	);
}

// Pour adapter une erreur native, DuploJSError ajoute un identifiant sans perdre l'objet Error d'origine.
export class FileAdapterError extends DCommon.DuploJSError.parentClass("file-adapter-error", Error) {}

export function wrapNativeFailure(cause: Error) {
	return DEither.left("file-error", new FileAdapterError(cause));
}

type _CheckCause = DCommon.ExpectType<
	FileAdapterError["cause"],
	Error,
	"strict"
>;

export async function readTextOrEmpty(path: string & DPath.Path) {
	const result = await DCommon.asyncPipe(
		DSFile.readTextFile(path),
		// Le cas ciblé devient son propre Left. Les autres restent dans le Left de lecture.
		DEither.extractErrorInLeft("file-system-read-text-file-not-found"),
	);

	if (DEither.hasInformation(result, "file-system-read-text-file-not-found")) {
		type _CheckMissingError = DCommon.ExpectType<
			DEither.GetValue<typeof result>,
			DSFile.ReadTextFileErrorNotFound,
			"strict"
		>;

		// Ce scénario tolère uniquement l'absence du fichier.
		return DEither.right("file-system-read-text-file", "");
	}

	return result;
}

// On peut aussi interpréter l'erreur contenue dans le Left directement par son identifiant.
export function describeReadError(error: DSFile.ReadTextFileErrors) {
	return DCommon.pipe(
		error,
		DPattern.matchWithErrorOtherwise(
			{
				"file-system-read-text-file-permission-denied": (denied) => `Accès refusé : ${denied.cause.message}`,
			},
			(otherError) => otherError.message,
		),
	);
}

/*
Le Left extérieur nomme l'opération ; les identifiants précis appartiennent à sa valeur.
matchWithError couvre chaque erreur déclarée ; matchWithErrorOtherwise conserve un repli.
Ne pas identifier la cause par son message ni par un code natif propre au runtime.
Pour les garanties et la propagation de Either, voir ../../01-fundamental/03-either/30-composition.ts.
*/

/**
 * @title Manipuler le système de fichiers
 *
 * Lecture, écriture et opérations de système de fichiers avec chemins typés et résultats `Either`.
 */
import * as DDataStructure from "@duplojs/lang/dataStructure";
import type * as DPath from "@duplojs/lang/path";
import * as DCommon from "@duplojs/lang/common";
import * as DSFile from "@duplojs/server/file";
import * as DEither from "@duplojs/lang/either";
import * as DPattern from "@duplojs/lang/pattern";

const textResourcePath: string & DPath.Path = DCommon.cast("/path/to/text/resource");

// Les fonctions de `@duplojs/server/file` prennent des chemins contraints
// et retournent un `Either` discriminable.
const readTextResourceResult = await DSFile.readTextFile(textResourcePath);

if (DEither.isRight(readTextResourceResult)) {
	type _CheckReadTextRight = DCommon.ExpectType<
		typeof readTextResourceResult,
		DEither.Right<"file-system-read-text-file", string>,
		"strict"
	>;
	void readTextResourceResult;

	const textResource = DEither.unwrapRight(readTextResourceResult);
	type _CheckTextResource = DCommon.ExpectType<
		typeof textResource,
		string,
		"strict"
	>;
} else {
	// Le Left porte l'échec de l'opération ; sa valeur porte l'erreur précise.
	type _CheckReadTextLeft = DCommon.ExpectType<
		typeof readTextResourceResult,
		DEither.Left<"file-system-read-text-file-error", DSFile.ReadTextFileErrors>,
		"strict"
	>;
	const error = DEither.unwrapLeft(readTextResourceResult);

	type _CheckError = DCommon.ExpectType<
		typeof error,
		DSFile.ReadTextFileErrors,
		"strict"
	>;

	const diagnosis = DPattern.matchWithErrorOtherwise(
		error,
		{
			"file-system-read-text-file-not-found": () => "missing-resource",
			"file-system-read-text-file-permission-denied": () => "access-denied",
		},
		// Conserver les autres erreurs, au lieu de toutes les traiter comme une absence.
		(otherError) => otherError,
	);
}

// Ces références ne créent ni n'inspectent les ressources.
const file = DSFile.createFileInterface(textResourcePath);
const folder = DSFile.createFolderInterface(textResourcePath);
const name = file.getName();

// L'inspection choisit l'interface selon la ressource présente sur le disque.
const inspected = await DSFile.createEntryInterface(textResourcePath);

/*
Un Path valide ne prouve ni existence ni accès (20-path.ts). Les méthodes des interfaces
délèguent aux opérations ; lire le contenu passe par .path. Après move/rename/relocate,
réutiliser la nouvelle interface retournée. Même après un contrôle d'existence, traiter l'I/O.
exists renvoie un Either ; isFile()/isFolder() ne préservent pas tous les diagnostics.
*/

/*
Opérations : readFile/writeFile (octets), readTextFile/writeTextFile (texte),
readJsonFile/writeJsonFile (JSON), appendFile/appendTextFile (ajout).
ensureDirectory crée les parents ; ensureFile ne tronque pas l'existant, mais exige son parent.
makeTemporaryFile/makeTemporaryDirectory créent des ressources temporaires.
*/

/*
readDirectory : chemins relatifs par défaut, options absolute et recursive (30-results.ts).
walkDirectory : générateur d'interfaces à discriminer ; stat : ressource, linkStat : lien.
copy/move/rename/relocate/remove : choisir le contrat dans ../../../API/020-server/10-file/index.llms.md.
*/

// Un JSON parsé n'est pas encore un contrat applicatif validé.
const configuration = await DEither.rightAsyncPipe(
	DSFile.readJsonFile(textResourcePath),
	DDataStructure.object({ version: DDataStructure.number() }).check,
);

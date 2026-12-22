/**
 * @title Dossiers et capacités du processus.
 *
 * Choisir l'origine des chemins et décider de la fin du programme au point d'entrée.
 */
import type * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DSCommon from "@duplojs/server/common";

// Le dossier du module localise ses ressources, indépendamment du lancement du processus.
// La capacité utilise import.meta du module appelant, sans reconstruire des sources
// supprimées par un bundler. Elle est remplaçable comme les autres capacités serveur.
export const moduleDirectory = DSCommon.getCurrentDirectoryName(import.meta);
export const resourcePath = DPath.resolveRelative([
	moduleDirectory,
	DPath.declarePath("resources/config.json"),
]);

type _CheckResource = DCommon.ExpectType<
	typeof resourcePath,
	string & DPath.Path & DPath.Absolute,
	"strict"
>;

// Le dossier de travail dépend du lancement et peut changer pendant l'exécution.
const workingDirectory = DSCommon.getCurrentWorkDirectory();
if (DEither.isRight(workingDirectory)) {
	const path = DEither.unwrapRight(workingDirectory);
	type _CheckDirectory = DCommon.ExpectType<
		typeof path,
		string & DPath.Absolute,
		"strict"
	>;
}

// Ces arguments excluent les entrées de lancement du runtime ; parsing : ../40-command/10-use.ts.
const args = DSCommon.getProcessArguments();

export function changeWorkingDirectory(path: string & DPath.Absolute) {
	// Affecte les prochaines opérations relatives du processus.
	return DSCommon.setCurrentWorkingDirectory(path);
}

/*
getCurrentWorkDirectoryOrThrow fournit le chemin ou lève ; setCurrentWorkingDirectory retourne Ok/Fail,
et sa variante OrThrow lève sur échec. Pour viser une ressource, préférer résoudre son chemin.
exitProcess(code) relève du point d'entrée qui interprète le résultat global : ../40-command/40-execution.ts.
*/

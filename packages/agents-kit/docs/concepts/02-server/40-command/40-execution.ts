/**
 * @title Exécuter une CLI depuis son point d'entrée.
 *
 * Réunir les commandes et lancer la CLI avec exec.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DSCommand from "@duplojs/server/command";
import * as DSCommon from "@duplojs/server/common";
// Imports explicites : aucune découverte des fichiers de commandes.
import { previewCommand } from "./60-optional-inputs";
import { usersCommand } from "./fixtures/users-command";

const result = await DSCommand.exec(
	{
		// displayName et description alimentent --help/-h, sans appeler le callback.
		displayName: "user-cli",
		description: "Manage users",
		// Arguments OU sous-commandes, sans mélange : le premier argument choisit la branche.
		subjects: [usersCommand, previewCommand],
	},
	// Invocation sans sous-commande uniquement ; les options du parent ne sont pas héritées.
	() => {
		DCommon.print("Use user-cli users --help to discover the available commands.");
	},
);

// Quitter avec un code d'échec si les entrées sont invalides.
if (DEither.isLeft(result)) {
	DSCommon.exitProcess(1);
}

/*
Depuis ce dossier, avec tsx disponible :
tsx 40-execution.ts --help
tsx 40-execution.ts users --help
tsx 40-execution.ts users create --help
tsx 40-execution.ts users create Alice --age=30 --dry-run
*/

/*
exec affiche les erreurs de validation sans appeler le callback ; son résultat ne fixe pas le code de sortie.
Le callback retourne void/Promise<void> : interpréter les Either métier à cet endroit.
Ses exceptions ne sont pas converties en erreurs de validation.
dataStructureErrorInterpreter personnalise les diagnostics de exec/execOptions.
Binaire publié et exécutable : voir 10-use.ts.
*/

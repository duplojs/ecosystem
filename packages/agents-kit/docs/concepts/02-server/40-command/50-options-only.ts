/**
 * @title Lire les options d’un script.
 *
 * Distinguer options validées, aide affichée et erreur avant de lancer le traitement.
 */
import * as DSCommand from "@duplojs/server/command";
import * as DSCommon from "@duplojs/server/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DEither from "@duplojs/lang/either";
import * as DCommon from "@duplojs/lang/common";

const result = await DSCommand.execOptions([
	DSCommand.createOption("format", DDataStructure.literal(["json", "text"])),
	DSCommand.createBooleanOption("verbose"),
]);

if (DEither.isLeft(result)) {
	DSCommon.exitProcess(1);
} else if (DEither.hasInformation(result, "success")) {
	const options = DEither.unwrapRight(result);
	type _CheckOptions = DCommon.ExpectType<
		typeof options,
		{
			readonly format: "json" | "text" | undefined;
			readonly verbose: boolean;
		},
		"strict"
	>;

	DCommon.print(options);
}
// La branche log-help ne déclenche aucun traitement après l'aide.

// L'aide log-help est aussi un Right : isRight ne suffit pas à autoriser le travail.
// execOptions ne vérifie pas les arguments restants après extraction des options.
// Pour des arguments positionnels ou un arbre, utiliser exec (40-execution.ts).

/**
 * @title Décoder les arguments et les options d'une commande.
 *
 * Utiliser directement des NewTypes comme contrats des valeurs reçues depuis le terminal.
 */
import * as DCommon from "@duplojs/lang/common";
import type * as DModeling from "@duplojs/lang/modeling";
import type * as DNumber from "@duplojs/lang/number";
import type * as DString from "@duplojs/lang/string";
import * as DSCommand from "@duplojs/server/command";
import { UserAge, UserName } from "./fixtures/user";

export const createUserCommand = DSCommand.create(
	"create",
	{
		description: "Preview user creation parameters",
		subjects: [
			DSCommand.createArgument("name", UserName, { description: "User name, at least 3 characters" }),
		],
		options: [
			DSCommand.createOption("age", UserAge, {
				required: true,
				aliases: ["a"],
				description: "Age in years, from 0 to 130",
			}),
			DSCommand.createBooleanOption("dry-run", {
				description: "Preview without applying changes",
			}),
		],
	},
	({ args, options }) => {
		// Le décodage transforme aussi "30" en nombre et établit les identités NewType.
		type _CheckInputs = DCommon.ExpectType<
			[typeof args.name, typeof options.age, typeof options["dry-run"]],
			[
				string & DModeling.NewType<"UserName", DString.MinCharacters<3>>,
				number & DModeling.NewType<"UserAge", DNumber.Integer | DNumber.GreaterThanOrEqual<0> | DNumber.LessThanOrEqual<130>>,
				boolean,
			],
			"strict"
		>;

		// Démonstration sans création d'utilisateur : le callback reçoit déjà les données validées.
		DCommon.print({
			name: args.name,
			age: options.age,
			dryRun: options["dry-run"],
		});
	},
);

// --age=30, --age 30 et -a 30 sont équivalents. L'option age est obligatoire.
// Un flag comme --dry-run vaut false si absent, true si présent, et ne reçoit pas de valeur.

/*
Les noms et alias se déclarent sans tirets, sans collision ; réserver help et h.
Une option à valeur est facultative par défaut (undefined), sauf required: true.
Sa présence sans valeur reste invalide ; une valeur de repli s'applique après validation.
--dry-run=false est invalide : un flag représente uniquement sa présence.
Pour les arguments facultatifs et les listes, voir 60-optional-inputs.ts.
*/

/**
 * @title Assembler des sous-commandes.
 *
 * Ajouter une action nommée dans les subjects d'une commande.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DSCommand from "@duplojs/server/command";
import { createUserCommand } from "../30-inputs";

export const usersCommand = DSCommand.create(
	"users",
	{
		description: "User operations",
		subjects: [createUserCommand],
	},
	() => {
		DCommon.print("Use user-cli users create --help to inspect the creation parameters.");
	},
);

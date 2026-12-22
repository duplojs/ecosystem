/**
 * @title Contrats métier des entrées utilisateur.
 *
 * Partager les NewTypes utilisés directement pour décoder les arguments et les options.
 */
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DModeling from "@duplojs/lang/modeling";

export const UserName = DModeling.createNewType(
	"UserName",
	DDataStructure.string(),
	[DDataStructure.minCharacters(3)],
);

export const UserAge = DModeling.createNewType(
	"UserAge",
	DDataStructure.number(),
	[
		DDataStructure.integer(),
		DDataStructure.greaterThanOrEqual(0),
		DDataStructure.lessThanOrEqual(130),
	],
);

/**
 * @title Types des entrées des exemples HTTP.
 *
 * Déclarer les NewTypes utilisés directement dans les extractions.
 */
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DModeling from "@duplojs/lang/modeling";

export const TeamId = DModeling.createNewType(
	"TeamId",
	DDataStructure.string(),
	[DDataStructure.minCharacters(1)],
);

export const UserName = DModeling.createNewType(
	"UserName",
	DDataStructure.string(),
	[DDataStructure.minCharacters(3)],
);
export type UserName = DDataStructure.StructureValue<typeof UserName>;

import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";
import type * as DString from "@duplojs-v1/lang/string";

const UserName = DModeling.createNewType(
	"UserName",
	DDataStructure.string(),
	[DDataStructure.trimmed(), DDataStructure.minCharacters(3)],
);
type UserName = DDataStructure.StructureValue<typeof UserName>;

const name = DEither.unwrapRightOrThrow(UserName.map("Alice"));
//    ^?
function display(name: UserName) {
	return `Hello ${name}`;
}
function useTrimmed(value: string & DString.Trimmed) {
	return value.length;
}
display(name);
useTrimmed(name);

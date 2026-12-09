import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const UserName = DModeling.createNewType(
	"UserName",
	DDataStructure.string(),
	[DDataStructure.minCharacters(3)],
);

const userNameResult = UserName.map("Alice");
//    ^?

if (DEither.hasInformation(userNameResult, "map-success")) {
	const userName = DEither.unwrapRightOrThrow(userNameResult);
	//    ^?
}

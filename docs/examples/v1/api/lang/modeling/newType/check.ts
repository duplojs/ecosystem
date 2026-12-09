import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const UserName = DModeling.createNewType(
	"UserName",
	DDataStructure.string(),
	[DDataStructure.minCharacters(3)],
);
declare const input: unknown;

const checked = UserName.check(input);
//    ^?
if (DEither.hasInformation(checked, "check-success")) {
	const name = DEither.unwrapRightOrThrow(checked);
	//    ^?
}
if (UserName.is(input)) {
	void input;
	//   ^?
}

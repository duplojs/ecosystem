import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const user = DDataStructure.object({ name: DDataStructure.string() });
const input = {
	name: "Jane",
	role: "admin",
};

// Left "check-error": the extra property is rejected
const checked = user.check(input);
//    ^?

const result = user.parse(input);
//    ^?
if (DEither.isRight(result)) {
	// { name: "Jane" }
	const parsed = DEither.unwrapRight(result);
	//    ^?
}

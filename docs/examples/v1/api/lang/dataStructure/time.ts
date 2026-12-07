import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";
import * as DChrono from "@duplojs-v1/lang/chrono";

const structure = DDataStructure.time();

const duration = DChrono.createTime(2, "hour");
// true
structure.is(duration);
// false
structure.is(7200000);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

const result = structure.check(duration);
if (DEither.isRight(result)) {
	const validDuration = DEither.unwrapRight(result);
	//    ^?
}

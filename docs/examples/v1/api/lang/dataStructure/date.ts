import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";
import * as DChrono from "@duplojs-v1/lang/chrono";

const structure = DDataStructure.date();

const start = DChrono.createDate("2024-01-15");
// true
structure.is(start);
// false
structure.is(new Date("2024-01-15T00:00:00.000Z"));

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

const result = structure.check(start);
if (DEither.isRight(result)) {
	const validStart = DEither.unwrapRight(result);
	//    ^?
}

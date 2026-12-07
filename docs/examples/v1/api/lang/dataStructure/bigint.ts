import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const structure = DDataStructure.bigint();

const counter = 42n;
// true
structure.is(counter);
// false
structure.is(42);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

const result = structure.check(counter);
if (DEither.isRight(result)) {
	const validCounter = DEither.unwrapRight(result);
	//    ^?
}

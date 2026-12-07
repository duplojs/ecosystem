import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const structure = DDataStructure.boolean();

const enabled = true;
// true
structure.is(enabled);
// true
structure.is(false);
// false
structure.is("true");

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

const result = structure.check(enabled);
if (DEither.isRight(result)) {
	const validEnabled = DEither.unwrapRight(result);
	//    ^?
}

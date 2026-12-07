import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const structure = DDataStructure.string([
	DDataStructure.minCharacters(3),
]);

const name = "Ada";
// true
structure.is(name);
// false
structure.is("Al");

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

const result = structure.check(name);
if (DEither.isRight(result)) {
	const validName = DEither.unwrapRight(result);
	//    ^?
}

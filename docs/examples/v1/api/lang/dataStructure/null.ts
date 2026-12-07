import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const structure = DDataStructure.null();

const absence = null;
// true
structure.is(absence);
// false
structure.is(undefined);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

const result = structure.check(absence);
if (DEither.isRight(result)) {
	const validAbsence = DEither.unwrapRight(result);
	//    ^?
}

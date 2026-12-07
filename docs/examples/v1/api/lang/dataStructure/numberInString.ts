import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.numberInString(),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("-12.5e2");
// false
structure.is("+12");

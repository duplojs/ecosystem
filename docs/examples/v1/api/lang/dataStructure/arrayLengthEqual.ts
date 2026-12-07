import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.array(DDataStructure.number(), [
	DDataStructure.arrayLengthEqual(3),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is([1, 2, 3]);
// false
structure.is([1, 2]);

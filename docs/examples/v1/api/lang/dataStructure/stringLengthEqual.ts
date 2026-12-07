import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.stringLengthEqual(2),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("FR");
// false
structure.is("FRA");

import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.maxCharacters(5),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("alice");
// false
structure.is("alexander");

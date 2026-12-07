import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.email(),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("jane@example.com");
// false
structure.is("jane..doe@example.com");

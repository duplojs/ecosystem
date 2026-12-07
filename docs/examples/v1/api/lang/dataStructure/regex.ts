import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.regex(/^user:[0-9]+$/),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("user:42");
// false
structure.is("user:abc");

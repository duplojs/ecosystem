import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.startsWith("user:"),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("user:42");
// false
structure.is("admin:42");

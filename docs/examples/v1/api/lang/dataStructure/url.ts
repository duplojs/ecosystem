import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.url(),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("https://example.com");
// false
structure.is("/relative");

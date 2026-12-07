import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.absolutePath(),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("/src/index.ts");
// false
structure.is("src/index.ts");

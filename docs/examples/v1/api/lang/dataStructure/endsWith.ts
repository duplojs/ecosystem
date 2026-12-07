import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.endsWith(".json"),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("settings.json");
// false
structure.is("settings.txt");

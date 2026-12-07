import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.include("lang"),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("duplo-lang");
// false
structure.is("duplo");

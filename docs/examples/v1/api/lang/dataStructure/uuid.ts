import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.uuid(),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("550e8400-e29b-41d4-a716-446655440000");
// false
structure.is("550e8400-e29b-01d4-a716-446655440000");

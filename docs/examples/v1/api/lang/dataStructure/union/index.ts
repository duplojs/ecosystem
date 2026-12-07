import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const identifier = DDataStructure.union([
	DDataStructure.string(),
	DDataStructure.number(),
]);

type Identifier = DDataStructure.StructureValue<typeof identifier>;
//   ^?

// true
identifier.is("user-42");
// true
identifier.is(42);
// false
identifier.is(false);

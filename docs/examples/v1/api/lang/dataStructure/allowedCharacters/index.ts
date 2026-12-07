import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const structure = DDataStructure.string([
	DDataStructure.allowedCharacters(["a-z", "0-9"]),
]);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("abc123");
// false
structure.is("abc-123");

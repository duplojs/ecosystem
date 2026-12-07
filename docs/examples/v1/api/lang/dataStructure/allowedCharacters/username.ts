import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const username = DDataStructure.string([
	DDataStructure.minCharacters(3),
	DDataStructure.maxCharacters(12),
	DDataStructure.allowedCharacters(["a-z", "0-9"]),
]);

type Username = DDataStructure.StructureValue<typeof username>;
//   ^?

// true
username.is("alice42");
// false: too short
username.is("ab");
// false: uppercase letter
username.is("Alice42");

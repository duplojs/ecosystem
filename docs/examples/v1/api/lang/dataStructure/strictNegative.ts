import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const change = DDataStructure.number([
	DDataStructure.strictNegative(),
]);

type Value = DDataStructure.StructureValue<typeof change>;
//   ^?

// true
change.is(-1);
// false
change.is(0);

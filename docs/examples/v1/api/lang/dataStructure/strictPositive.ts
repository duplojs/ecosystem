import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const duration = DDataStructure.number([
	DDataStructure.strictPositive(),
]);

type Value = DDataStructure.StructureValue<typeof duration>;
//   ^?

// true
duration.is(1);
// false
duration.is(0);

import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const amount = DDataStructure.number([
	DDataStructure.safe(),
]);

type Value = DDataStructure.StructureValue<typeof amount>;
//   ^?

// true
amount.is(1.5);
// false
amount.is(Number.MAX_SAFE_INTEGER);

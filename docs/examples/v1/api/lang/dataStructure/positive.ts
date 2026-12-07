import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const balance = DDataStructure.number([
	DDataStructure.positive(),
]);

type Value = DDataStructure.StructureValue<typeof balance>;
//   ^?

// true
balance.is(0);
// false
balance.is(-1);

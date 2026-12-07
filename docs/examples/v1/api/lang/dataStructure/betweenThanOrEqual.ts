import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const percentage = DDataStructure.number([
	DDataStructure.betweenThanOrEqual(0, 100),
]);

type Value = DDataStructure.StructureValue<typeof percentage>;
//   ^?

// true
percentage.is(100);
// false
percentage.is(101);

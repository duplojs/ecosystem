import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const percentage = DDataStructure.number([
	DDataStructure.betweenThan(0, 100),
]);

type Value = DDataStructure.StructureValue<typeof percentage>;
//   ^?

// true
percentage.is(50);
// false
percentage.is(0);

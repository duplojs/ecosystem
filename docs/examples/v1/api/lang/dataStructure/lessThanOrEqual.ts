import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const score = DDataStructure.number([
	DDataStructure.lessThanOrEqual(100),
]);

type Value = DDataStructure.StructureValue<typeof score>;
//   ^?

// true
score.is(100);
// false
score.is(101);

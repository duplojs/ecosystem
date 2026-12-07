import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const score = DDataStructure.number([
	DDataStructure.lessThan(100),
]);

type Value = DDataStructure.StructureValue<typeof score>;
//   ^?

// true
score.is(99);
// false
score.is(100);

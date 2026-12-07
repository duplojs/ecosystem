import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const age = DDataStructure.number([
	DDataStructure.greaterThanOrEqual(18),
]);

type Value = DDataStructure.StructureValue<typeof age>;
//   ^?

// true
age.is(18);
// false
age.is(17);

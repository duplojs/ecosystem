import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const age = DDataStructure.number([
	DDataStructure.greaterThan(18),
]);

type Value = DDataStructure.StructureValue<typeof age>;
//   ^?

// true
age.is(19);
// false
age.is(18);

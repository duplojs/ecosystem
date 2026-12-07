import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const quantity = DDataStructure.number([
	DDataStructure.integer(),
]);

type Value = DDataStructure.StructureValue<typeof quantity>;
//   ^?

// true
quantity.is(42);
// false
quantity.is(3.5);

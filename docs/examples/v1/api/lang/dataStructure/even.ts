import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const quantity = DDataStructure.number([
	DDataStructure.even(),
]);

type Value = DDataStructure.StructureValue<typeof quantity>;
//   ^?

// true
quantity.is(-4);
// false
quantity.is(3);

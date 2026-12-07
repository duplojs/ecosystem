import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const quantity = DDataStructure.number([
	DDataStructure.odd(),
]);

type Value = DDataStructure.StructureValue<typeof quantity>;
//   ^?

// true
quantity.is(-3);
// false
quantity.is(4);

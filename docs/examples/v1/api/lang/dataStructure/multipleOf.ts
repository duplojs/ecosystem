import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const quantity = DDataStructure.number([
	DDataStructure.multipleOf(5),
]);

type Value = DDataStructure.StructureValue<typeof quantity>;
//   ^?

// true
quantity.is(15);
// false
quantity.is(16);

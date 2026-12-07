import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const quantity = DDataStructure.number([
	DDataStructure.integer(),
	DDataStructure.strictPositive(),
]);

type Quantity = DDataStructure.StructureValue<typeof quantity>;
//   ^?

// true
quantity.is(3);
// false: zero is not strictly positive
quantity.is(0);
// false: the quantity must be an integer
quantity.is(1.5);

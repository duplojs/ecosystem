import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const divisor = DDataStructure.number([
	DDataStructure.notZero(),
]);

type Value = DDataStructure.StructureValue<typeof divisor>;
//   ^?

// true
divisor.is(-2);
// false
divisor.is(0);

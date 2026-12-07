import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const structure = DDataStructure.number([
	DDataStructure.integer(),
]);

const quantity = 42;
// true
structure.is(quantity);
// false
structure.is(3.5);

type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

const anyNumber = DDataStructure.number();
// true
anyNumber.is(3.5);
// false
anyNumber.is(Infinity);
// false
anyNumber.is(NaN);

const result = structure.check(quantity);
if (DEither.isRight(result)) {
	const validQuantity = DEither.unwrapRight(result);
	//    ^?
}

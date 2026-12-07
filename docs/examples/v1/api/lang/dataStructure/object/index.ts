import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const user = DDataStructure.object({
	name: DDataStructure.string(),
	age: DDataStructure.number(),
});

type User = DDataStructure.StructureValue<typeof user>;
//   ^?

// true
user.is({
	name: "Jane",
	age: 30,
});
// false: age is missing
user.is({ name: "Jane" });

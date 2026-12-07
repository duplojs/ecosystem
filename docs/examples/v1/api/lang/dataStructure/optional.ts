import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const user = DDataStructure.object({
	name: DDataStructure.string(),
	nickname: DDataStructure.optional(DDataStructure.string()),
});

type User = DDataStructure.StructureValue<typeof user>;
//   ^?

// true
user.is({ name: "Jane" });
// true
user.is({
	name: "Jane",
	nickname: "Jay",
});

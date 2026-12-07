import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const profile = DDataStructure.object({
	name: DDataStructure.string(),
	nickname: DDataStructure.optional(DDataStructure.string()),
	address: DDataStructure.object({
		city: DDataStructure.string(),
	}),
	tags: DDataStructure.array(DDataStructure.string()),
});

type Profile = DDataStructure.StructureValue<typeof profile>;
//   ^?

// nickname may be omitted
const result = profile.check({
	name: "Jane",
	address: { city: "Paris" },
	tags: ["admin"],
});

void result;
//    ^?

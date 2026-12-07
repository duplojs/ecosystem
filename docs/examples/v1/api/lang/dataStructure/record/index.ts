import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const scores = DDataStructure.record(
	DDataStructure.string(),
	DDataStructure.number(),
);

type Scores = DDataStructure.StructureValue<typeof scores>;
//   ^?

// true
scores.is({
	alice: 10,
	bob: 8,
});
// false: every value must be a number
scores.is({ alice: "10" });

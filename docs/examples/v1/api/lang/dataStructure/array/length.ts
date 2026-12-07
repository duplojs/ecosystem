import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const team = DDataStructure.array(
	DDataStructure.string(),
	[DDataStructure.minElements(2)],
);

type Team = DDataStructure.StructureValue<typeof team>;
//   ^?

// false: at least two elements are required
team.is(["Jane"]);
// true
team.is(["Jane", "Alex"]);

import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const tasks = DDataStructure.array(
	DDataStructure.object({
		title: DDataStructure.string(),
		done: DDataStructure.boolean(),
	}),
);

type Tasks = DDataStructure.StructureValue<typeof tasks>;
//   ^?

// true
tasks.is([{
	title: "Write documentation",
	done: false,
}]);
// false: done must be a boolean
tasks.is([{
	title: "Review",
	done: "yes",
}]);

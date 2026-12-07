import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

interface Tree {
	readonly name: string;
	readonly children: readonly Tree[];
}

const tree: DDataStructure.Structure<Tree> = DDataStructure.object({
	name: DDataStructure.string(),
	children: DDataStructure.array(DDataStructure.lazy(() => tree)),
}).contract();

const result = tree.check({
	name: "root",
	children: [{
		name: "leaf",
		children: [],
	}],
});

void result;
//    ^?

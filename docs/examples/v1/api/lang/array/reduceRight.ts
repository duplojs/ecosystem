import * as DArray from "@duplojs-v1/lang/array";

interface NavigationNode {
	label: string;
	child: NavigationNode | null;
}

const sections = ["Shop", "Books", "Fiction"];

const navigation = DArray.reduceRight(
	sections,
	DArray.reduceFrom<NavigationNode | null>(null),
	({ element, lastValue, next }) => next({
		label: element,
		child: lastValue,
	}),
);
// {
//   label: "Shop",
//   child: {
//     label: "Books",
//     child: { label: "Fiction", child: null },
//   },
// }

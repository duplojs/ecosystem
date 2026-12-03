import * as DArray from "@duplojs-v1/lang/array";

const values = [1, 2, 3, 4];

const labels = DArray.select(
	values,
	({ element, select, skip }) => element % 2 === 0
		? select(`even-${element}`)
		: skip(),
);
void labels;
//    ^?
// ["even-2", "even-4"]

import * as DArray from "@duplojs-v1/lang/array";

const values = [
	1,
	2,
	3,
	4,
	5,
];

const groups = DArray.chunk(values, 2);
//    ^?
// [[1, 2], [3, 4], [5]]

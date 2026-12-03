import * as DArray from "@duplojs-v1/lang/array";

const nested: number[][][] = [[[1], [2]], [[3]]];

const values = DArray.flat(nested, 2);
// [1, 2, 3]

const [first] = values;
//     ^?

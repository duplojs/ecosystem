import * as DArray from "@duplojs-v1/lang/array";

const singleTag = DArray.coalescing("typescript");
//    ^?
// ["typescript"]

const selectedTags = ["typescript", "functional"] as const;
const tags = DArray.coalescing(selectedTags);
//    ^?
// ["typescript", "functional"], the same array as selectedTags.

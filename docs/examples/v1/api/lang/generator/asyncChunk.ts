import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

// Order identifiers arrive progressively from a remote source.
declare const orderIds: AsyncIterable<number>;

const batches = DGenerator.asyncChunk(orderIds, 2);

const result = await DArray.from(batches);
//    ^?

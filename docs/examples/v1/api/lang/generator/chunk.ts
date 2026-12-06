import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";

const orderIds = DGenerator.loop(
	({ count, next, exit }) => count < 5
		? next(count + 1)
		: exit(),
);

const batches = DCommon.pipe(
	orderIds,
	DGenerator.chunk(2),
);

const remainingBatches = DArray.from(batches);
// [[3, 4], [5]]

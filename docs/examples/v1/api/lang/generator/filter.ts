import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";
import * as DNumber from "@duplojs-v1/lang/number";

const readings = DGenerator.loop(
	({ count, next, exit }) => count < 5
		? next(count + 1)
		: exit(),
);

const evenReadings = DCommon.pipe(
	readings,
	DGenerator.filter(DNumber.isEven),
);

const result = DArray.from(evenReadings);
//    ^?
// [2, 4]

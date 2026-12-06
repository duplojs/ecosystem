import * as DCommon from "@duplojs-v1/lang/common";
import * as DNumber from "@duplojs-v1/lang/number";

const values = [10, 2, -4, 21];
const ascending = DNumber.sort(values, "ASC");
// ascending: [-4, 2, 10, 21]

const descending = DCommon.pipe(
	values,
	DNumber.sort("DSC"),
);
// descending: [21, 10, 2, -4]
// values: [10, 2, -4, 21]

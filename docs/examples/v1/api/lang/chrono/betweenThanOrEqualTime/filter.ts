import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const minimum = DChrono.createTime(10, "second");
const maximum = DChrono.createTime(20, "second");
const durations = [
	DChrono.createTime(5, "second"),
	DChrono.createTime(10, "second"),
	DChrono.createTime(15, "second"),
	DChrono.createTime(25, "second"),
];

const allowedDurationsInSeconds = DCommon.pipe(
	durations,
	DArray.filter(DChrono.betweenThanOrEqualTime(minimum, maximum)),
	DArray.map(DChrono.computeTime("second")),
);
// [10, 15]

import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const routeDurations = [
	DChrono.createTime(45, "minute"),
	DChrono.createTime(10, "minute"),
	DChrono.createTime(30, "minute"),
] as const;

const descending = DCommon.pipe(
	routeDurations,
	DChrono.sortTimes("DSC"),
	DArray.map(DChrono.computeTime("minute")),
);
// [45, 30, 10]

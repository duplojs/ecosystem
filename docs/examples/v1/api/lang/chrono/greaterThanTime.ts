import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const breakThreshold = DChrono.createTime(60, "minute");
const workSessions = [
	DChrono.createTime(45, "minute"),
	DChrono.createTime(60, "minute"),
	DChrono.createTime(90, "minute"),
];

const sessionsRequiringBreak = DCommon.pipe(
	workSessions,
	DArray.filter(DChrono.greaterThanTime(breakThreshold)),
	DArray.map(DChrono.computeTime("minute")),
);
// [90]

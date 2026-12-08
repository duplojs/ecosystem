import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const duration = DChrono.createTime(2, "hour");
const result = DCommon.pipe(
	duration,
	DChrono.addTime(DChrono.createTime(30, "minute")),
);

// 150
DChrono.computeTime(result, "minute");

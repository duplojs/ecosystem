import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const start = DChrono.createDate("2024-01-01");
const end = DChrono.createDate("2024-01-03");
// 48
const hours = DCommon.pipe(
	end,
	DChrono.getDifference(start),
	DChrono.computeTime("hour"),
);


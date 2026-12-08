import * as DChrono from "@duplojs-v1/lang/chrono";

const duration = DChrono.createTime(90, "minute");

// 5400000
DChrono.toTimeValue(duration);
// -2500
DChrono.toTimeValue("time2500-");

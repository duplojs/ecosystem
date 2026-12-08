import * as DChrono from "@duplojs-v1/lang/chrono";

const duration = DChrono.createTime(90, "minute");

// 1.5
DChrono.computeTime(duration, "hour");
// 5400
DChrono.computeTime(duration, "second");

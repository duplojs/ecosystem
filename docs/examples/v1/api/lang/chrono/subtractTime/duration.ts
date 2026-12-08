import * as DChrono from "@duplojs-v1/lang/chrono";

const duration = DChrono.createTime(2, "hour");
const result = DChrono.subtractTime(duration, DChrono.createTime(30, "minute"));

// 90
DChrono.computeTime(result, "minute");

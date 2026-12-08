import * as DChrono from "@duplojs-v1/lang/chrono";

const start = DChrono.createDate("2024-01-01");
const end = DChrono.createDate("2024-01-03");

// 2
DChrono.computeTime(DChrono.getDifference(end, start), "day");
// -2
DChrono.computeTime(DChrono.getDifference(start, end), "day");
// 0
DChrono.computeTime(DChrono.getDifference(start, start), "day");

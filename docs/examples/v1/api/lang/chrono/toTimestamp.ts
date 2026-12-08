import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-01");

// 1609459200000
DChrono.toTimestamp(date);
// -1000
DChrono.toTimestamp("date1000-");

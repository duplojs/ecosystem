import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-01");
const duration = DChrono.createTime(2, "hour");
const result = DChrono.addTime(date, duration);

// "2024-01-01T02:00:00.000Z"
DChrono.toDateISOString(result);

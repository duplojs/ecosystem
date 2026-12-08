import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-01");
const duration = DChrono.createTime(2, "hour");
const result = DChrono.subtractTime(date, duration);

// "2023-12-31T22:00:00.000Z"
DChrono.toDateISOString(result);

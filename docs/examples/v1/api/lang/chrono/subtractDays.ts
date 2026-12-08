import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-03-01");
const result = DChrono.subtractDays(date, 2);

// "2024-02-28T00:00:00.000Z"
DChrono.toDateISOString(result);

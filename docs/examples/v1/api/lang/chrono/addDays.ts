import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-02-28");
const result = DChrono.addDays(date, 2);

// "2024-03-01T00:00:00.000Z"
DChrono.toDateISOString(result);

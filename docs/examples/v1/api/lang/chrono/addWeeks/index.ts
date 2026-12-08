import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-28");
const result = DChrono.addWeeks(date, 2);

// "2024-02-11T00:00:00.000Z"
DChrono.toDateISOString(result);

import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-01");
const result = DChrono.addHours(date, 2);

// "2024-01-01T02:00:00.000Z"
DChrono.toDateISOString(result);

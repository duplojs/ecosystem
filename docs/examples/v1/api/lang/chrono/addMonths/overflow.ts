import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2023-01-31");
const result = DChrono.addMonths(date, 1);

// "2023-03-03T00:00:00.000Z"
DChrono.toDateISOString(result);

import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-01");
const result = DChrono.subtractMilliseconds(date, 250);

// "2023-12-31T23:59:59.750Z"
DChrono.toDateISOString(result);

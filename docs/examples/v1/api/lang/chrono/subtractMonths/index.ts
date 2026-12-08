import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-15");
const result = DChrono.subtractMonths(date, 2);

// "2023-11-15T00:00:00.000Z"
DChrono.toDateISOString(result);

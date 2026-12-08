import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-01");
const result = DChrono.subtractHours(date, 2);

// "2023-12-31T22:00:00.000Z"
DChrono.toDateISOString(result);

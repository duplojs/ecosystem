import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-02-29");
const result = DChrono.subtractYears(date, 1);

// "2023-03-01T00:00:00.000Z"
DChrono.toDateISOString(result);

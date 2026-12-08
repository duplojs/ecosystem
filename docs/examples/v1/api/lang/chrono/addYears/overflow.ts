import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-02-29");
const result = DChrono.addYears(date, 1);

// "2025-03-01T00:00:00.000Z"
DChrono.toDateISOString(result);

import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2023-12-15");
const result = DChrono.addYears(date, 1);

// "2024-12-15T00:00:00.000Z"
DChrono.toDateISOString(result);

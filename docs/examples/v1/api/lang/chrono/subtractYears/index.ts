import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-15");
const result = DChrono.subtractYears(date, 1);

// "2023-01-15T00:00:00.000Z"
DChrono.toDateISOString(result);

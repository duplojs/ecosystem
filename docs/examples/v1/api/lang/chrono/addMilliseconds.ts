import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-01");
const result = DChrono.addMilliseconds(date, 250);

// "2024-01-01T00:00:00.250Z"
DChrono.toDateISOString(result);

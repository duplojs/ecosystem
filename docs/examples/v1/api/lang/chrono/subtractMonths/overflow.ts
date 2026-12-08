import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-03-31");
const result = DChrono.subtractMonths(date, 1);

// "2024-03-02T00:00:00.000Z"
DChrono.toDateISOString(result);

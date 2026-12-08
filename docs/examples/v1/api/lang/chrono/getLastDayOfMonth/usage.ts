import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-02-15");
const start = DChrono.getFirstDayOfMonth(date);
const end = DChrono.getLastDayOfMonth(date);

// "2024-02-01T00:00:00.000Z"
DChrono.toDateISOString(start);
// "2024-02-29T23:59:59.999Z"
DChrono.toDateISOString(end);

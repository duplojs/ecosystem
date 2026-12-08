import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-01");

// "2021-01-01T00:00:00.000Z"
DChrono.toDateISOString(date);
// "1969-12-31T23:59:59.000Z"
DChrono.toDateISOString("date1000-");

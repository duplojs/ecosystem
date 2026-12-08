import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-01");

// 2021
DChrono.getYear(date);
// 2020
DChrono.getYear(date, "America/New_York");

import * as DChrono from "@duplojs-v1/lang/chrono";

// 53, ISO year 2020
DChrono.getWeekOfYear(DChrono.createDate("2021-01-01"));
// 1, ISO year 2021
DChrono.getWeekOfYear(DChrono.createDate("2021-01-04"));
// 1, ISO year 2019
DChrono.getWeekOfYear(DChrono.createDate("2018-12-31"));

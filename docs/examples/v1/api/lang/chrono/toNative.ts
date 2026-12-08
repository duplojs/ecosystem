import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.toNative(DChrono.createDate("2021-01-01"));
const duration = DChrono.toNative("time2500+");

// "2021-01-01T00:00:00.000Z"
date.toISOString();
// 2500
void duration;

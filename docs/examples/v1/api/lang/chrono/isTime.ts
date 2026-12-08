import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DArray from "@duplojs-v1/lang/array";

const values: (DChrono.TheDate | DChrono.TheTime | number)[] = [
	DChrono.createDate("2026-09-30"),
	DChrono.createTime(2, "hour"),
	90_000,
];

const durations = DArray.filter(values, DChrono.isTime);
//    ^?

const milliseconds = DArray.map(durations, DChrono.toTimeValue);
// [7200000]

import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DArray from "@duplojs-v1/lang/array";

const values: (DChrono.TheDate | DChrono.TheTime | string)[] = [
	DChrono.createDate("2026-09-30"),
	DChrono.createTime(2, "hour"),
	"not a date",
];

const dates = DArray.filter(values, DChrono.isDate);
//    ^?

const timestamps = DArray.map(dates, DChrono.toTimestamp);
// [1790726400000]

import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-01");
const duration = DChrono.createTime(90, "minute");

const payload = JSON.stringify({
	date: DChrono.serialize(date),
	duration: DChrono.serialize(duration),
});
// '{"date":"date1609459200000+","duration":"time5400000+"}'

const restored = DChrono.serialize(duration);
//    ^?

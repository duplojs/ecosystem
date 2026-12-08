import * as DChrono from "@duplojs-v1/lang/chrono";

const duration = DChrono.createTime({
	value: 0,
	hour: 1,
	minute: 30,
	second: 15,
});
// Right<"time-created", TheTime>: 1 hour, 30 minutes and 15 seconds

const restored = DChrono.createTime("time90000+");
// Right<"time-created", TheTime>: 90 seconds

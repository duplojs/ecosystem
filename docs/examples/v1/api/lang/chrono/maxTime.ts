import * as DChrono from "@duplojs-v1/lang/chrono";

const longestRoute = DChrono.maxTime(<const>[
	DChrono.createTime(45, "minute"),
	DChrono.createTime(10, "minute"),
	DChrono.createTime(30, "minute"),
]);

// 45
DChrono.computeTime(longestRoute, "minute");

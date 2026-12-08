import * as DChrono from "@duplojs-v1/lang/chrono";

const shortestRoute = DChrono.minTime(<const>[
	DChrono.createTime(45, "minute"),
	DChrono.createTime(10, "minute"),
	DChrono.createTime(30, "minute"),
]);

// 10
DChrono.computeTime(shortestRoute, "minute");

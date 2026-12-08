import * as DChrono from "@duplojs-v1/lang/chrono";

const timeLimit = DChrono.createTime(30, "minute");

function isFastEnough(elapsed: DChrono.TheTime) {
	if (DChrono.lessThanTime(elapsed, timeLimit)) {
		return "Within time limit";
	}

	return "Time limit reached";
}

// true: "Within time limit"
isFastEnough(DChrono.createTime(25, "minute"));
// false: "Time limit reached"
isFastEnough(DChrono.createTime(30, "minute"));

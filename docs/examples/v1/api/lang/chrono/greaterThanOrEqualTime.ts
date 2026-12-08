import * as DChrono from "@duplojs-v1/lang/chrono";

const minimumWork = DChrono.createTime(60, "minute");

function hasEarnedBreak(workDuration: DChrono.TheTime) {
	if (DChrono.greaterThanOrEqualTime(workDuration, minimumWork)) {
		return "Break earned";
	}

	return "Keep working";
}

// true: "Break earned"
hasEarnedBreak(DChrono.createTime(60, "minute"));
// false: "Keep working"
hasEarnedBreak(DChrono.createTime(45, "minute"));

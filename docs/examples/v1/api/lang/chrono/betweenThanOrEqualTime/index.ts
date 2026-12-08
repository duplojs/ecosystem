import * as DChrono from "@duplojs-v1/lang/chrono";

const minimum = DChrono.createTime(10, "minute");
const maximum = DChrono.createTime(20, "minute");

function isWaitAllowed(wait: DChrono.TheTime) {
	if (DChrono.betweenThanOrEqualTime(wait, minimum, maximum)) {
		return "Accepted";
	}

	return "Rejected";
}

// true: "Accepted": inside the waiting time.
isWaitAllowed(DChrono.createTime(15, "minute"));
// false: "Rejected": outside the interval.
isWaitAllowed(DChrono.createTime(25, "minute"));
// true: "Accepted": lower boundary.
isWaitAllowed(minimum);
// true: "Accepted": upper boundary.
isWaitAllowed(maximum);

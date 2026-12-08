import * as DChrono from "@duplojs-v1/lang/chrono";

const minimum = DChrono.createTime(10, "minute");
const maximum = DChrono.createTime(20, "minute");

function isTrainingDurationValid(duration: DChrono.TheTime) {
	if (DChrono.betweenThanTime(duration, minimum, maximum)) {
		return "Accepted";
	}

	return "Rejected";
}

// true: "Accepted": inside the training duration.
isTrainingDurationValid(DChrono.createTime(15, "minute"));
// false: "Rejected": outside the interval.
isTrainingDurationValid(DChrono.createTime(25, "minute"));
// false: "Rejected": lower boundary.
isTrainingDurationValid(minimum);
// false: "Rejected": upper boundary.
isTrainingDurationValid(maximum);

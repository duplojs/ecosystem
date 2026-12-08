import * as DChrono from "@duplojs-v1/lang/chrono";

const minimum = DChrono.createDate("2024-06-10");
const maximum = DChrono.createDate("2024-06-20");

function isCovered(serviceDate: DChrono.TheDate) {
	if (DChrono.betweenThanOrEqualDate(serviceDate, minimum, maximum)) {
		return "Accepted";
	}

	return "Rejected";
}

// true: "Accepted": inside the coverage period.
isCovered(DChrono.createDate("2024-06-15"));
// false: "Rejected": outside the interval.
isCovered(DChrono.createDate("2024-06-25"));
// true: "Accepted": lower boundary.
isCovered(minimum);
// true: "Accepted": upper boundary.
isCovered(maximum);

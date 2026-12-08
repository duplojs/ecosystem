import * as DChrono from "@duplojs-v1/lang/chrono";

const maximumDuration = DChrono.createTime(30, "minute");

function isWithinBudget(duration: DChrono.TheTime) {
	if (DChrono.lessThanOrEqualTime(duration, maximumDuration)) {
		return "Within budget";
	}

	return "Over budget";
}

// true: "Within budget"
isWithinBudget(DChrono.createTime(30, "minute"));
// false: "Over budget"
isWithinBudget(DChrono.createTime(45, "minute"));

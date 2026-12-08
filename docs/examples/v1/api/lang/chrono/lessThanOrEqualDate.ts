import * as DChrono from "@duplojs-v1/lang/chrono";

const deadline = DChrono.createDate("2024-06-15");

function canSubmit(submittedAt: DChrono.TheDate) {
	if (DChrono.lessThanOrEqualDate(submittedAt, deadline)) {
		return "Submission accepted";
	}

	return "Submission late";
}

// true: "Submission accepted"
canSubmit(DChrono.createDate("2024-06-15"));
// false: "Submission late"
canSubmit(DChrono.createDate("2024-06-16"));

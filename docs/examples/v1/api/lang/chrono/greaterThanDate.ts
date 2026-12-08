import * as DChrono from "@duplojs-v1/lang/chrono";

const deadline = DChrono.createDate("2024-06-15");

function isOverdue(today: DChrono.TheDate) {
	if (DChrono.greaterThanDate(today, deadline)) {
		return "Overdue";
	}

	return "Still on time";
}

// true: "Overdue"
isOverdue(DChrono.createDate("2024-06-16"));
// false: "Still on time"
isOverdue(DChrono.createDate("2024-06-15"));

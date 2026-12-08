import * as DChrono from "@duplojs-v1/lang/chrono";

const openingDay = DChrono.createDate("2024-06-15");

function isSaleOpen(today: DChrono.TheDate) {
	if (DChrono.greaterThanOrEqualDate(today, openingDay)) {
		return "Sale open";
	}

	return "Sale not open";
}

// true: "Sale open"
isSaleOpen(DChrono.createDate("2024-06-15"));
// false: "Sale not open"
isSaleOpen(DChrono.createDate("2024-06-14"));

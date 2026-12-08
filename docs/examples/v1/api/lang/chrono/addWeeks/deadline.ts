import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const orderDate = DChrono.createDate("2024-01-01");
const deadline = DCommon.pipe(
	orderDate,
	DChrono.addWeeks(2),
	DChrono.addDays(3),
	DChrono.subtractHours(2),
);

// "2024-01-17T22:00:00.000Z"
DChrono.toDateISOString(deadline);

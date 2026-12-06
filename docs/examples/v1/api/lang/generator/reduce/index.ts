import * as DGenerator from "@duplojs-v1/lang/generator";

declare function readSeatRequests(): Generator<number>;

// The source yields requests for 2, 3, then 2 seats.
const remainingSeats = DGenerator.reduce(
	readSeatRequests(),
	4,
	({ item, lastValue, next }) => {
		if (item > lastValue) {
			return next(lastValue);
		}

		return next(lastValue - item);
	},
);
// 0: the request for 3 seats is skipped, then the last 2 seats are reserved.

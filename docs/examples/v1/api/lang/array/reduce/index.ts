import * as DArray from "@duplojs-v1/lang/array";

const requestedSeats = [2, 3, 2];

const remainingSeats = DArray.reduce(
	requestedSeats,
	4,
	({ element, lastValue, next }) => {
		if (element > lastValue) {
			return next(lastValue);
		}

		return next(lastValue - element);
	},
);
// 0: the request for 3 seats is skipped, then the last 2 seats are reserved.

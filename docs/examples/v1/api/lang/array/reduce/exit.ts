import * as DArray from "@duplojs-v1/lang/array";

const withdrawals = [20, 15, 30, 5];

const balance = DArray.reduce(
	withdrawals,
	50,
	({ element, index, lastValue, next, exit }) => {
		if (element > lastValue) {
			return exit({
				rejectedAt: index,
				balance: lastValue,
			});
		}

		return next(lastValue - element);
	},
);
void balance;
//   ^?
// { rejectedAt: 2, balance: 15 }; the last withdrawal is not processed.

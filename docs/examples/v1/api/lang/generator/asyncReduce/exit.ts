import * as DGenerator from "@duplojs-v1/lang/generator";

declare function readWithdrawals(): AsyncGenerator<number>;

// The source can yield 20, 15, 30, then 5.
const balance = await DGenerator.asyncReduce(
	readWithdrawals(),
	50,
	({ item, index, lastValue, next, exit }) => {
		if (item > lastValue) {
			return exit({
				rejectedAt: index,
				balance: lastValue,
			});
		}

		return next(lastValue - item);
	},
);
void balance;
//   ^?
// { rejectedAt: 2, balance: 15 }; the final withdrawal is never requested.

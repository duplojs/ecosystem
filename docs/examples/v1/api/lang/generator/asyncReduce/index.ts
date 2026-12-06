import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";

interface Transaction {
	amount: number;
	currency: string;
}

declare function readTransactions(): AsyncGenerator<Transaction>;
declare function convertToEuros(transaction: Transaction): Promise<number>;

// The source yields three transactions, converted to 4, 7 and 3 euros.
const total = await DCommon.pipe(
	readTransactions(),
	DGenerator.asyncReduce(
		0,
		async({ item, lastValue, next }) => {
			const amountInEuros = await convertToEuros(item);

			return next(lastValue + amountInEuros);
		},
	),
);
// 14: the accumulator takes the values 4, 11, then 14.

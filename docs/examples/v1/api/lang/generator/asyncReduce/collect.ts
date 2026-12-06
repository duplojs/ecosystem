import * as DGenerator from "@duplojs-v1/lang/generator";

interface Order {
	id: string;
	paid: boolean;
}

declare function readOrders(): AsyncGenerator<Order>;

// The source yields paid A1, unpaid A2, then paid A3.
const paidIds = await DGenerator.asyncReduce(
	readOrders(),
	DGenerator.reduceFrom<readonly string[]>([]),
	({ item, lastValue, next, nextPush }) => item.paid
		? nextPush(lastValue, item.id)
		: next(lastValue),
);
// ["A1", "A3"]

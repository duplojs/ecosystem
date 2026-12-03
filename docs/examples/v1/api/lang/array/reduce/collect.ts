import * as DArray from "@duplojs-v1/lang/array";

const orders = [
	{
		id: "A1",
		paid: true,
	},
	{
		id: "A2",
		paid: false,
	},
	{
		id: "A3",
		paid: true,
	},
];

const paidIds = DArray.reduce(
	orders,
	DArray.reduceFrom<readonly string[]>([]),
	({ element, lastValue, next, nextPush }) => element.paid
		? nextPush(lastValue, element.id)
		: next(lastValue),
);
// ["A1", "A3"]

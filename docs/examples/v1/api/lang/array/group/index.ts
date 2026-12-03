import * as DArray from "@duplojs-v1/lang/array";

const orders = [{
	id: "A1",
	paid: true,
}, {
	id: "A2",
	paid: false,
}, {
	id: "A3",
	paid: true,
}];

const ordersByStatus = DArray.group(
	orders,
	(order, { output }) => order.paid
		? output("paid", order.id)
		: output("pending", order.id),
);
void ordersByStatus;
//   ^?
// { paid: ["A1", "A3"], pending: ["A2"] }

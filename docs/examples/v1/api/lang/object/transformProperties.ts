import * as DObject from "@duplojs-v1/lang/object";

const order = {
	id: "A-42",
	totalCents: 1250,
	itemCount: 3,
	paid: true,
};

const displayOrder = DObject.transformProperties(
	order,
	{
		totalCents: (cents) => `${cents / 100} EUR`,
		itemCount: (count) => `${count} items`,
	},
);

void displayOrder;
//   ^?
// { id: "A-42", totalCents: "12.5 EUR", itemCount: "3 items", paid: true }

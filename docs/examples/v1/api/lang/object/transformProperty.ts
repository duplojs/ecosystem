import * as DObject from "@duplojs-v1/lang/object";
import * as DCommon from "@duplojs-v1/lang/common";

const order = {
	id: "A-42",
	totalCents: 1250,
	paid: true,
};

const displayOrder = DCommon.pipe(
	order,
	DObject.transformProperty(
		"totalCents",
		(cents) => `${cents / 100} EUR`,
	),
);

void displayOrder;
//   ^?
// { id: "A-42", totalCents: "12.5 EUR", paid: true }

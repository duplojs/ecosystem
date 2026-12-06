import * as DObject from "@duplojs-v1/lang/object";

const order = {
	customer: {
		address: {
			city: "Paris",
			postcode: 75001,
		},
	},
};

const city = DObject.getDeepProperty(order, "customer.address.city");
//    ^?
// "Paris"

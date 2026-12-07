import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const fulfillment = DDataStructure.union([
	DDataStructure.object({
		method: DDataStructure.literal("pickup"),
		storeId: DDataStructure.string(),
	}),
	DDataStructure.object({
		method: DDataStructure.literal("delivery"),
		address: DDataStructure.string(),
	}),
]);

const input = {
	method: "delivery",
	address: "12 Main Street",
	requestId: "req-42",
};

// Left "check-error": requestId is not described by either alternative
const checked = fulfillment.check(input);

const result = fulfillment.parse(input);
//    ^?

if (DEither.isRight(result)) {
	// { method: "delivery", address: "12 Main Street" }
	const order = DEither.unwrapRight(result);
	//    ^?
}

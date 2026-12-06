import * as DObject from "@duplojs-v1/lang/object";
import * as DCommon from "@duplojs-v1/lang/common";

declare const payment:
	| {
		status: "paid";
		receiptId: string;
	}
	| {
		status: "pending";
		retryAfter: number;
	};

if (DObject.discriminate(payment, "status", DCommon.equal("paid"))) {
	const receiptId = payment.receiptId;
	//    ^?
} else {
	const retryAfter = payment.retryAfter;
	//    ^?
}

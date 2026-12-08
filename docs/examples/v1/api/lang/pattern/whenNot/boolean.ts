import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

interface Shipment {
	destination: string;
	total: number;
}
declare const shipment: Shipment;
declare const freeShippingThreshold: number;

const cost = DCommon.pipe(
	shipment,
	DPattern.whenNot(
		(value) => value.total >= freeShippingThreshold,
		(value) => {
			void value;
			//   ^?
			return value.total + 5;
		},
	),
	DPattern.otherwise((remaining) => {
		void remaining;
		//   ^?
		return remaining.total;
	}),
);

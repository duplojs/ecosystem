import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

interface Reading {
	sensor: string;
	temperature: number;
}
declare const reading: Reading;
declare const limit: number;

const notice = DCommon.pipe(
	reading,
	DPattern.when(
		(value) => value.temperature > limit,
		(value) => {
			void value;
			//   ^?
			return `Alert: ${value.sensor}`;
		},
	),
	DPattern.otherwise((remaining) => {
		void remaining;
		//   ^?
		return `Normal: ${remaining.sensor}`;
	}),
);
void notice;
//   ^?

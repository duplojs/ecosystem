import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

interface Packet {
	items: ["text", string] | ["count", number];
}
declare const packet: Packet;

const content = DCommon.pipe(
	packet,
	DPattern.match(
		{ items: ["text"] },
		(value) => {
			void value;
			//   ^?
			return value.items[1];
		},
	),
	DPattern.match(
		{ items: ["count"] },
		(value) => {
			void value;
			//   ^?
			return value.items[1];
		},
	),
	DPattern.exhaustive,
);

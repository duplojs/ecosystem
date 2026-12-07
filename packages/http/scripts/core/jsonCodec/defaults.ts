import * as DChrono from "@duplojs/lang/chrono";
import * as DString from "@duplojs/lang/string";
import { createJsonCodec, createJsonCodecs } from "./base";

export const theDateJsonCodec = createJsonCodec(
	DChrono.TheDate,
	DChrono.toTimestamp,
	DChrono.createDateOrThrow,
);

export const theTimeJsonCodec = createJsonCodec(
	DChrono.TheTime,
	DChrono.toTimeValue,
	DChrono.createTimeOrThrow,
);

export const bigintJsonCodec = createJsonCodec(
	BigInt,
	DString.to,
	(value) => BigInt(value),
);

export const nativeDateJsonCodec = createJsonCodec(
	Date,
	(value) => value.toISOString(),
	(value) => new Date(value),
);

export const defaultJsonCodecs = createJsonCodecs({
	date: theDateJsonCodec,
	time: theTimeJsonCodec,
	bigint: bigintJsonCodec,
	nativeDate: nativeDateJsonCodec,
});

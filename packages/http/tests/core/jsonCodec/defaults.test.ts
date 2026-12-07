import { bigintJsonCodec, defaultJsonCodecs, nativeDateJsonCodec, theDateJsonCodec, theTimeJsonCodec, jsonSerializationKey } from "@core";
import * as DChrono from "@duplojs/lang/chrono";
import type * as DCommon from "@duplojs/lang/common";

describe("default JSON codecs", () => {
	const date = DChrono.createDateOrThrow(1735787045000);
	const time = DChrono.createTimeOrThrow(12345);
	const nativeDate = new Date("2025-01-02T03:04:05.000Z");

	it.each([
		{
			input: date,
			type: "TheDate",
			content: DChrono.toTimestamp(date),
		},
		{
			input: time,
			type: "TheTime",
			content: 12345,
		},
		{
			input: 123456789012345678901234567890n,
			type: "BigInt",
			content: "123456789012345678901234567890",
		},
		{
			input: -42n,
			type: "BigInt",
			content: "-42",
		},
		{
			input: 0n,
			type: "BigInt",
			content: "0",
		},
		{
			input: nativeDate,
			type: "Date",
			content: "2025-01-02T03:04:05.000Z",
		},
	])("encodes and reconstructs $type at the root and in collections", ({ input, type, content }) => {
		expect(JSON.parse(defaultJsonCodecs.jsonStringify(input))).toStrictEqual({
			[jsonSerializationKey]: true,
			type,
			content,
		});
		expect(defaultJsonCodecs.jsonParse(defaultJsonCodecs.jsonStringify(input))).toStrictEqual(input);
		const nested = {
			value: input,
			list: [
				null,
				"text",
				12,
				false,
				input,
			],
		};
		expect(defaultJsonCodecs.jsonParse(defaultJsonCodecs.jsonStringify(nested))).toStrictEqual(nested);
	});

	it("reconstructs mixed default values despite date toJSON methods", () => {
		const input = [
			date,
			time,
			nativeDate,
			42n,
			{
				date,
				time,
				nativeDate,
				integer: 42n,
			},
		];

		expect(defaultJsonCodecs.jsonParse(defaultJsonCodecs.jsonStringify(input))).toStrictEqual(input);
	});

	it("retains the declared encode and decode types", () => {
		const dateResult = theDateJsonCodec.decode(theDateJsonCodec.encode(date));
		const timeResult = theTimeJsonCodec.decode(theTimeJsonCodec.encode(time));
		const bigintResult = bigintJsonCodec.decode(bigintJsonCodec.encode(12n));
		const nativeDateResult = nativeDateJsonCodec.decode(nativeDateJsonCodec.encode(nativeDate));

		type _Date = DCommon.ExpectType<typeof dateResult, DChrono.TheDate, "strict">;
		type _Time = DCommon.ExpectType<typeof timeResult, DChrono.TheTime, "strict">;
		type _Bigint = DCommon.ExpectType<typeof bigintResult, bigint, "strict">;
		type _NativeDate = DCommon.ExpectType<typeof nativeDateResult, Date, "strict">;

		expect([dateResult, timeResult, bigintResult, nativeDateResult]).toStrictEqual([date, time, 12n, nativeDate]);
	});

	it("propagates invalid bigint and native date serialization errors", () => {
		expect(() => defaultJsonCodecs.jsonParse(JSON.stringify({
			[jsonSerializationKey]: true,
			type: "BigInt",
			content: "invalid",
		}))).toThrow(SyntaxError);
		expect(() => defaultJsonCodecs.jsonStringify(new Date("invalid"))).toThrow(RangeError);
	});
});

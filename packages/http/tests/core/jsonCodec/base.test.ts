import { createJsonCodec, createJsonCodecs, jsonCodecKind, jsonCodecsKind, jsonSerializationKey, type JsonCodec } from "@core";
import type * as DCommon from "@duplojs/lang/common";
import * as DArray from "@duplojs/lang/array";

class Amount {
	public constructor(public readonly cents: number) {}
}

const amountCodec = createJsonCodec(Amount, (value) => ({ cents: value.cents }), (value) => new Amount(value.cents));

describe("createJsonCodec", () => {
	it("preserves constructor, callbacks and inferred encoded values", () => {
		const encode = vi.fn((value: Amount) => value.cents);
		const decode = vi.fn((value: number) => new Amount(value));
		const codec = createJsonCodec(Amount, encode, decode);

		type _Check = DCommon.ExpectType<typeof codec, JsonCodec<typeof Amount, number>, "strict">;

		expect(jsonCodecKind.has(codec)).toBe(true);
		expect(codec.constructor).toBe(Amount);
		expect(codec.encode).toBe(encode);
		expect(codec.decode).toBe(decode);
		expect(codec.decode(codec.encode(new Amount(42)))).toStrictEqual(new Amount(42));
	});

	it("rejects callbacks inconsistent with the constructor or encoded value", () => {
		// @ts-expect-error encoder must accept the constructor instance
		createJsonCodec(Amount, (value: string) => value, () => new Amount(0));
		// @ts-expect-error decoder must accept the encoded number
		createJsonCodec(Amount, (value) => value.cents, (value: string) => new Amount(Number(value)));
		// @ts-expect-error decoder must return the constructor instance
		createJsonCodec(Amount, (value) => value.cents, () => "wrong");
		// @ts-expect-error encoded values must be JSON serializable
		createJsonCodec(Amount, () => 1n, () => new Amount(0));
	});
});

describe("createJsonCodecs", () => {
	it("serializes a root undefined as an empty JSON object", () => {
		const codecs = createJsonCodecs({});
		const result = codecs.jsonStringify(undefined);

		type _Check = DCommon.ExpectType<typeof result, string, "strict">;

		expect(result).toBe("{}");
		expect(codecs.jsonParse(result)).toStrictEqual({});
	});

	it("keeps its definition and memoizes a constructor-name lookup without inherited keys", () => {
		const definition = { amount: amountCodec };
		const codecs = createJsonCodecs(definition);

		expect(jsonCodecsKind.has(codecs)).toBe(true);
		expect(codecs.definition).toBe(definition);
		expect(codecs.context.value).toBe(codecs.context.value);
		expect(codecs.context.value.Amount).toBe(amountCodec);
		expect(codecs.context.value.toString).toBeUndefined();
	});

	it("rejects duplicate constructors even under distinct definition keys", () => {
		const otherAmountCodec = createJsonCodec(Amount, (value) => value.cents, (value) => new Amount(value));
		// @ts-expect-error two codecs must not target the same constructor
		createJsonCodecs({
			first: amountCodec,
			second: otherAmountCodec,
		});
	});

	it("uses the reserved marker and constructor name independently of the definition key", () => {
		const codecs = createJsonCodecs({ unrelatedKey: amountCodec });
		const wire = codecs.jsonStringify(new Amount(42));

		expect(JSON.parse(wire)).toStrictEqual({
			[jsonSerializationKey]: true,
			type: "Amount",
			content: { cents: 42 },
		});
		expect(codecs.jsonParse(wire)).toStrictEqual(new Amount(42));
	});

	it("round trips custom values mixed with plain objects, arrays and primitives", () => {
		const codecs = createJsonCodecs({ amount: amountCodec });
		const input = {
			amount: new Amount(12),
			values: [
				new Amount(34),
				null,
				false,
				0,
				"text",
				{ nested: true },
			],
		};

		expect(codecs.jsonParse(codecs.jsonStringify(input))).toStrictEqual(input);
	});

	it("supports codecs for custom collection constructors", () => {
		const mapCodec = createJsonCodec(Map, (value) => DArray.from(value), (entries) => new Map(entries));
		const codecs = createJsonCodecs({
			amount: amountCodec,
			map: mapCodec,
		});
		const input = new Map([["first", new Amount(42)], ["second", new Amount(10)]]);

		expect(codecs.jsonParse(codecs.jsonStringify(input))).toStrictEqual(input);
	});

	it.each([
		{
			input: null,
			expected: "null",
		},
		{
			input: true,
			expected: "true",
		},
		{
			input: 0,
			expected: "0",
		},
		{
			input: "text",
			expected: "\"text\"",
		},
		{
			input: {
				omitted: undefined,
				kept: null,
			},
			expected: "{\"kept\":null}",
		},
		{
			input: [undefined, null],
			expected: "[null,null]",
		},
	])("preserves standard JSON semantics for $expected", ({ input, expected }) => {
		const codecs = createJsonCodecs({});

		expect(codecs.jsonStringify(input)).toBe(expected);
		expect(codecs.jsonParse(expected)).toStrictEqual(JSON.parse(expected));
	});

	it("does not recognize an ordinary object whose constructor is not a function", () => {
		const dateCodec = createJsonCodec(Date, (value) => value.toISOString(), (value) => new Date(value));
		const codecs = createJsonCodecs({ date: dateCodec });
		const input = {
			constructor: { name: "Date" },
			value: "example",
		};

		expect(codecs.jsonStringify(input)).toBe(JSON.stringify(input));
		const decoded = codecs.jsonParse(codecs.jsonStringify(input));
		expect(decoded).not.toBeInstanceOf(Date);
		expect(JSON.stringify(decoded)).toBe(JSON.stringify(input));
	});

	it("leaves missing and null constructors as ordinary JSON", () => {
		const codecs = createJsonCodecs({ amount: amountCodec });
		const input = {
			constructor: null,
			nested: { constructor: undefined },
		};

		expect(codecs.jsonParse(codecs.jsonStringify(input))).toStrictEqual({
			constructor: null,
			nested: {},
		});
	});

	it("recognizes constructors by stable name across independent definitions", () => {
		const OtherAmount = class Amount {
			public constructor(public readonly cents: number) {}
		};
		const server = createJsonCodecs({ serverKey: amountCodec });
		const clientCodec = createJsonCodec(
			OtherAmount,
			(value) => ({ cents: value.cents }),
			(value) => new OtherAmount(value.cents),
		);
		const client = createJsonCodecs({ clientKey: clientCodec });

		expect(client.jsonParse(server.jsonStringify(new Amount(50)))).toStrictEqual(new OtherAmount(50));
		expect(server.jsonStringify(new OtherAmount(50))).toBe(server.jsonStringify(new Amount(50)));
	});

	it.each([
		{ value: {} },
		{ value: {
			[jsonSerializationKey]: false,
			type: "Amount",
			content: { cents: 1 },
		} },
		{ value: {
			[jsonSerializationKey]: true,
			content: { cents: 1 },
		} },
		{ value: {
			[jsonSerializationKey]: true,
			type: "Amount",
		} },
		{ value: {
			[jsonSerializationKey]: true,
			type: "unknown",
			content: 1,
		} },
		{ value: {
			[jsonSerializationKey]: true,
			type: "toString",
			content: 1,
		} },
	])("preserves unrecognized or incomplete envelopes: $value", ({ value }) => {
		expect(createJsonCodecs({ amount: amountCodec }).jsonParse(JSON.stringify(value))).toStrictEqual(value);
	});

	it("propagates parse, encode, decode and standard serialization failures", () => {
		const encodeError = new Error("encode failed");
		const decodeError = new Error("decode failed");
		const codecs = createJsonCodecs({ amount: createJsonCodec(Amount, () => {
			throw encodeError;
		}, () => {
			throw decodeError;
		}) });
		const cycle: { self?: unknown } = {};
		cycle.self = cycle;

		expect(() => codecs.jsonStringify(new Amount(1))).toThrow(encodeError);
		expect(() => codecs.jsonParse(JSON.stringify({
			[jsonSerializationKey]: true,
			type: "Amount",
			content: null,
		}))).toThrow(decodeError);
		expect(() => codecs.jsonParse("{invalid}")).toThrow(SyntaxError);
		expect(() => codecs.jsonStringify(cycle)).toThrow(TypeError);
		expect(() => createJsonCodecs({}).jsonStringify({ value: 1n })).toThrow(TypeError);
	});
});

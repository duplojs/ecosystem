import { createKind } from "@core/kind";
import * as DCommon from "@duplojs/lang/common";
import * as DObject from "@duplojs/lang/object";
import type * as DKind from "@duplojs/lang/kind";

export const jsonSerializationKey = "@DuploJS/serialized\u0000";
export const responseJsonCodecsHeaderKey = "x-duplojs-response-json-codecs";

export type JsonSerializationValue = (
	| null
	| boolean
	| number
	| string
	| readonly JsonSerializationValue[]
	| { readonly [key: string]: JsonSerializationValue }
);

export interface JsonCodecConstructor {
	readonly name: string;
	readonly prototype: unknown;
}

export type JsonCodecValue<
	GenericConstructor extends JsonCodecConstructor,
> = GenericConstructor extends BigIntConstructor
	? bigint
	: GenericConstructor["prototype"];

export const jsonCodecKind = createKind("json-codec");

export interface JsonCodec<
	GenericConstructor extends JsonCodecConstructor = JsonCodecConstructor,
	GenericEncodedValue extends JsonSerializationValue = JsonSerializationValue,
> extends DKind.Kind<typeof jsonCodecKind> {
	readonly constructor: GenericConstructor;
	encode(value: JsonCodecValue<GenericConstructor>): GenericEncodedValue;
	decode(value: GenericEncodedValue): JsonCodecValue<GenericConstructor>;
}

export function createJsonCodec<
	GenericConstructor extends JsonCodecConstructor,
	GenericEncodedValue extends JsonSerializationValue,
>(
	constructor: GenericConstructor,
	encode: (value: JsonCodecValue<NoInfer<GenericConstructor>>) => GenericEncodedValue,
	decode: (value: NoInfer<GenericEncodedValue>) => JsonCodecValue<NoInfer<GenericConstructor>>,
): JsonCodec<GenericConstructor, GenericEncodedValue> {
	return {
		constructor,
		encode,
		decode,
		[jsonCodecKind.runTimeKey]: null,
	} satisfies DKind.Remove<JsonCodec<GenericConstructor, GenericEncodedValue>> as never;
}

export type JsonCodecsContext = Record<string, JsonCodec | undefined>;

export const jsonCodecsKind = createKind("json-codecs");

export interface JsonCodecs<
	GenericDefinition extends Record<string, JsonCodec> = Record<string, JsonCodec>,
> extends DKind.Kind<typeof jsonCodecsKind> {
	readonly definition: GenericDefinition;
	readonly context: DCommon.Memoized<JsonCodecsContext>;
	jsonStringify(value: unknown): string;
	jsonParse(value: string): unknown;
}

type ForbiddenDuplicateJsonCodecs<
	GenericDefinition extends Record<string, JsonCodec>,
> = {
	[Prop in keyof GenericDefinition]: {
		[OtherProp in Exclude<keyof GenericDefinition, Prop>]: DCommon.IsEqual<
			GenericDefinition[Prop]["constructor"],
			GenericDefinition[OtherProp]["constructor"]
		> extends true
			? DCommon.ComputedTypeError<"Several JSON codecs use the same constructor.">
			: never
	}[Exclude<keyof GenericDefinition, Prop>]
}[keyof GenericDefinition] extends infer InferredError
	? DCommon.IsNever<InferredError> extends true
		? unknown
		: InferredError
	: never;

export function createJsonCodecs<
	GenericDefinition extends Record<string, JsonCodec>,
>(
	definition: (
		& GenericDefinition
		& ForbiddenDuplicateJsonCodecs<GenericDefinition>
	),
): JsonCodecs<GenericDefinition> {
	const context = DCommon.memo<JsonCodecsContext>(() => {
		const codecs: JsonCodecsContext = Object.create(null);

		for (const codec of DObject.values(definition)) {
			codecs[codec.constructor.name] = codec;
		}

		return codecs;
	});

	function jsonReplacer(this: Record<string, unknown>, key: string, value: unknown): unknown {
		const originalValue = this[key];

		if (originalValue === null || originalValue === undefined) {
			return value;
		}

		const constructor = (originalValue as { constructor?: JsonCodecConstructor }).constructor;
		const codec = constructor && typeof constructor === "function" && context.value[constructor.name];

		if (!codec) {
			return value;
		}

		return {
			[jsonSerializationKey]: true,
			type: codec.constructor.name,
			content: codec.encode(originalValue),
		};
	}

	function jsonReviver(_key: string, value: unknown): unknown {
		if (
			value === null
			|| typeof value !== "object"
			|| !(jsonSerializationKey in value)
			|| value[jsonSerializationKey] !== true
			|| !("type" in value)
			|| !("content" in value)
		) {
			return value;
		}

		const codec = context.value[value.type as never];

		return codec ? codec.decode(value.content as never) : value;
	}

	return {
		definition,
		context,
		jsonStringify(value: unknown) {
			return JSON.stringify(value, jsonReplacer) ?? "{}";
		},
		jsonParse(value: string): unknown {
			return JSON.parse(value, jsonReviver);
		},
		[jsonCodecsKind.runTimeKey]: null,
	} satisfies DKind.Remove<JsonCodecs<GenericDefinition>> as never;
}

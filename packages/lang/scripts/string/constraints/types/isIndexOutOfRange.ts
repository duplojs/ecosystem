import type * as DCommon from "@scripts/common";
import type * as DNumber from "@scripts/number";
import type { ExtractLengthEqual, LengthEqual } from "../lengthEqual";
import type { ExtractMaxCharacters, MaxCharacters } from "../maxCharacters";

type IsOutOfRangeFromBound<
	GenericBound extends number,
	GenericIndex extends number,
> = DCommon.IsEqual<GenericIndex, number> extends true
	? DCommon.IsEqual<GenericBound, 0>
	: DNumber.IsNegative<GenericIndex> extends true
		? DNumber.IsGreater<DNumber.Absolute<GenericIndex>, GenericBound>
		: DNumber.IsGreaterOrEqual<GenericIndex, GenericBound>;

type IsOutOfRangeByMax<
	GenericString extends string,
	GenericIndex extends number,
> = ExtractMaxCharacters<GenericString, unknown> extends MaxCharacters<infer InferredMax extends number>
	? IsOutOfRangeFromBound<InferredMax, GenericIndex>
	: false;

type IsOutOfRangeByLength<
	GenericString extends string,
	GenericIndex extends number,
> = ExtractLengthEqual<GenericString, unknown> extends LengthEqual<infer InferredLength extends number>
	? IsOutOfRangeFromBound<InferredLength, GenericIndex>
	: false;

export type IsIndexOutOfRange<
	GenericString extends string,
	GenericIndex extends number,
> = true extends (
    | IsOutOfRangeByMax<GenericString, GenericIndex>
    | IsOutOfRangeByLength<GenericString, GenericIndex>
)
	? true
	: false;

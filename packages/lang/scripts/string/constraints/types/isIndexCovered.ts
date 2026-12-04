import type * as DCommon from "@scripts/common";
import type * as DNumber from "@scripts/number";
import type { ExtractLengthEqual, LengthEqual } from "../lengthEqual";
import type { ExtractMinCharacters, MinCharacters } from "../minCharacters";

type IsCoveredByLength<
	GenericString extends string,
	GenericIndex extends number,
> = ExtractLengthEqual<GenericString, unknown> extends LengthEqual<infer InferredLength>
	? DNumber.IsNegative<GenericIndex> extends true
		? DNumber.IsGreaterOrEqual<InferredLength, DNumber.Absolute<GenericIndex>>
		: DNumber.IsGreater<InferredLength, GenericIndex>
	: false;

type IsCoveredByMin<
	GenericString extends string,
	GenericIndex extends number,
> = ExtractMinCharacters<GenericString, unknown> extends MinCharacters<infer InferredMin>
	? DNumber.IsNegative<GenericIndex> extends true
		? DNumber.IsGreaterOrEqual<InferredMin, DNumber.Absolute<GenericIndex>>
		: DNumber.IsGreater<InferredMin, GenericIndex>
	: false;

export type IsIndexCovered<
	GenericString extends string,
	GenericIndex extends number,
> = DCommon.IsEqual<GenericIndex, number> extends true
	? false
	: true extends (
        | IsCoveredByLength<GenericString, GenericIndex>
        | IsCoveredByMin<GenericString, GenericIndex>
	)
		? true
		: false;

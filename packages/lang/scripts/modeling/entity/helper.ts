import type * as DCommon from "@scripts/common";
import type * as DDataStructure from "@scripts/dataStructure";
import type * as DString from "@scripts/string";
import * as DArray from "@scripts/array";
import { type Entity, entityKind, EntityStructure, type ExtractByEntityName, type GetEntityName } from "./base";
import { type NewType } from "../newType";
import { type ObjectTag } from "../taggedObject";

export function hasEntityName<
	GenericInput extends unknown,
	GenericName extends (
		GenericInput extends Entity
			? GetEntityName<GenericInput>
			: never
	),
>(
	name: DCommon.MaybeArray<GenericName>,
): (
	input: GenericInput,
) => input is ExtractByEntityName<GenericInput, GenericName>;

export function hasEntityName<
	GenericInput extends unknown,
	GenericName extends (
		GenericInput extends Entity
			? GetEntityName<GenericInput>
			: never
	),
>(
	input: GenericInput,
	name: DCommon.MaybeArray<GenericName>,
): input is ExtractByEntityName<GenericInput, GenericName>;

export function hasEntityName(
	...args:
		| [name: DCommon.MaybeArray<string>]
		| [input: unknown, name: DCommon.MaybeArray<string>]
): any {
	if (args.length === 1) {
		const [name] = args;

		return (input: unknown) => hasEntityName(input, name as never);
	}

	const [input, name] = args;

	return entityKind.has(input)
		&& DArray.includes(
			DArray.coalescing(name),
			entityKind.getValue(input),
		);
}

export type ForbiddenMissingNewTypeInEntityShape<
	GenericValue extends unknown,
	GenericPath extends readonly string[] = readonly [],
> = GenericValue extends (
	| ObjectTag
	| NewType
	| null
	| undefined
	| Entity
)
	? never
	: GenericValue extends readonly (infer InferredElement)[]
		? ForbiddenMissingNewTypeInEntityShape<
			InferredElement,
			readonly [...GenericPath, "[number]"]
		>
		: GenericValue extends object
			? DCommon.And<[
				DCommon.IsExtends<keyof GenericValue, string>,
				DCommon.Not<DCommon.IsExtends<DCommon.AnyFunction, GenericValue[keyof GenericValue]>>,
			]> extends true
				? {
					[Prop in keyof GenericValue]-?: ForbiddenMissingNewTypeInEntityShape<
						GenericValue[Prop],
						readonly [...GenericPath, `${Extract<Prop, string | number>}`]
					>
				}[keyof GenericValue]
				: DCommon.ComputedTypeError<`Value at '${DString.Join<GenericPath, ".">}' is not a NewType.`>
			: DCommon.ComputedTypeError<`Value at '${DString.Join<GenericPath, ".">}' is not a NewType.`>;

export function createEntity<
	GenericName extends Capitalize<string>,
	GenericShape extends DDataStructure.ShapeObjectStructure,
>(
	name: GenericName,
	shape: () => (
		& GenericShape
		& DCommon.NeverCoalescing<
			ForbiddenMissingNewTypeInEntityShape<
				DDataStructure.ShapeObjectStructureValue<GenericShape>
			>,
			unknown
		>
	),
) {
	return EntityStructure(
		name,
		shape,
	);
}

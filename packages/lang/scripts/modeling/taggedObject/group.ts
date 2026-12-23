import type * as DKind from "@scripts/kind";
import type * as DCommon from "@scripts/common";
import type * as DDataStructure from "@scripts/dataStructure";
import type * as DObject from "@scripts/object";
import * as DString from "@scripts/string";
import * as DArray from "@scripts/array";
import { type createKind } from "../kind";
import { type GetTagValue, type ObjectTag, type ShapeTaggedObjectStructure, type TaggedObjectStructure } from "./base";
import { createTaggedObject, getTagValue, type RequireTaggedObjectSameShape } from "./helper";

type ObjectTagGroupKindHandler = ReturnType<
	typeof createKind<
		"object-tag-group",
		{
			name: string;
			properties: object;
		}
	>
>;

export interface ObjectTagGroup<
	GenericName extends string = string,
	GenericProperties extends object = {},
> extends DKind.Kind<
		ObjectTagGroupKindHandler,
		{
			name: GenericName;
			properties: GenericProperties;
		}
	> {

}

type ObjectTagGroupInput = ObjectTagGroup | readonly ObjectTagGroupInput[];

type ComputeGroupTag<
	GenericGroups extends readonly ObjectTagGroupInput[],
	GenericSeenNames extends string = never,
> = GenericGroups extends readonly []
	? ""
	: GenericGroups extends readonly [
		infer InferredFirst extends ObjectTagGroupInput,
		...infer InferredRest extends readonly ObjectTagGroupInput[],
	]
		? InferredFirst extends readonly ObjectTagGroupInput[]
			? ComputeGroupTag<readonly [...InferredFirst, ...InferredRest], GenericSeenNames>
			: InferredFirst extends ObjectTagGroup
				? DKind.GetValue<ObjectTagGroupKindHandler, InferredFirst>["name"] extends GenericSeenNames
					? ComputeGroupTag<InferredRest, GenericSeenNames>
					: `[${DKind.GetValue<ObjectTagGroupKindHandler, InferredFirst>["name"]}]${ComputeGroupTag<
						InferredRest,
						GenericSeenNames | DKind.GetValue<ObjectTagGroupKindHandler, InferredFirst>["name"]
					>}`
				: never
		: never;

type ComputeGroupShape<
	GenericGroup extends ObjectTagGroupInput,
> = GenericGroup extends ObjectTagGroup
	? DKind.GetValue<ObjectTagGroupKindHandler, GenericGroup>["properties"]
	: GenericGroup extends readonly []
		? unknown
		: GenericGroup extends readonly [
			infer InferredFirst extends ObjectTagGroupInput,
			...infer InferredRest extends readonly ObjectTagGroupInput[],
		]
			? ComputeGroupShape<InferredFirst> & ComputeGroupShape<InferredRest>
			: never;

export type ObjectTagWithGroup<
	GenericValue extends string = string,
	GenericGroup extends ObjectTagGroupInput = ObjectTagGroup,
> = (
	& ObjectTag<`${ComputeGroupTag<DArray.Coalescing<GenericGroup>>}${GenericValue}`>
	& DCommon.UnionToIntersection<ComputeGroupShape<GenericGroup>>
);

type ExtractTagGroups<
	GenericTagValue extends string,
> = string extends GenericTagValue
	? never
	: GenericTagValue extends `${string}[${infer InferredGroup}]${infer InferredRest}`
		? InferredGroup | ExtractTagGroups<InferredRest>
		: never;

export function hasTagGroup<
	GenericInput extends ObjectTag,
	GenericGroup extends ExtractTagGroups<GetTagValue<GenericInput>>,
>(
	group: DCommon.MaybeArray<GenericGroup>,
): (input: GenericInput) => input is Extract<
	GenericInput,
	ObjectTag<`${string}[${GenericGroup}]${string}`>
>;

export function hasTagGroup<
	GenericInput extends ObjectTag,
	GenericGroup extends ExtractTagGroups<GetTagValue<GenericInput>>,
>(
	input: GenericInput,
	group: DCommon.MaybeArray<GenericGroup>,
): input is Extract<
	GenericInput,
	ObjectTag<`${string}[${GenericGroup}]${string}`>
>;

export function hasTagGroup(
	...args:
		| [group: DCommon.MaybeArray<string>]
		| [input: ObjectTag, group: DCommon.MaybeArray<string>]
): any {
	if (args.length === 1) {
		const [group] = args;

		return (input: ObjectTag) => hasTagGroup(input, group as never);
	}

	const [input, group] = args;
	const tagValue = getTagValue(input);

	return DArray.is(group)
		? DArray.some(group, (value) => DString.includes(tagValue, `[${value}]`))
		: DString.includes(tagValue, `[${group}]`);
}

export interface ObjectTagGroupHandler<
	GenericName extends string = string,
	GenericShape extends DDataStructure.ShapeObjectStructure = DDataStructure.ShapeObjectStructure,
> {
	readonly name: GenericName;
	readonly shape: GenericShape;
}

export type GetObjectTagGroup<
	GenericHandler extends ObjectTagGroupHandler,
> = ObjectTagGroup<
	GenericHandler["name"],
	DDataStructure.ShapeObjectStructureValue<GenericHandler["shape"]>
>;

export function createObjectTagGroup<
	GenericGroup extends ObjectTagGroup,
>(
	name: DKind.GetValue<ObjectTagGroupKindHandler, GenericGroup>["name"],
): <
	GenericShape extends ShapeTaggedObjectStructure<
		& ObjectTag
		& DKind.GetValue<ObjectTagGroupKindHandler, GenericGroup>["properties"]
	>,
>(
	shape: (
		& GenericShape
		& RequireTaggedObjectSameShape<
			& ObjectTag
			& DKind.GetValue<ObjectTagGroupKindHandler, GenericGroup>["properties"],
			GenericShape
		>
	),
) => ObjectTagGroupHandler<
	DKind.GetValue<ObjectTagGroupKindHandler, GenericGroup>["name"],
	GenericShape
>;

export function createObjectTagGroup<
	GenericName extends string,
	GenericShape extends DDataStructure.ShapeObjectStructure,
>(
	name: GenericName,
	shape: GenericShape,
): ObjectTagGroupHandler<GenericName, GenericShape>;

export function createObjectTagGroup(
	...args: [name: string]
		| [name: string, shape: DDataStructure.ShapeObjectStructure]
): any {
	if (args.length === 1) {
		const [name] = args;
		return (shape: DDataStructure.ShapeObjectStructure) => createObjectTagGroup(name, shape);
	}

	const [name, shape] = args;
	return {
		name,
		shape,
	};
}

type GroupHandlerInput = ObjectTagGroupHandler | readonly GroupHandlerInput[];

type GroupsFromHandlers<
	GenericHandlers extends GroupHandlerInput,
> = GenericHandlers extends ObjectTagGroupHandler
	? GetObjectTagGroup<GenericHandlers>
	: GenericHandlers extends readonly []
		? readonly []
		: GenericHandlers extends readonly [
			infer InferredFirst extends GroupHandlerInput,
			...infer InferredRest extends readonly GroupHandlerInput[],
		]
			? readonly [GroupsFromHandlers<InferredFirst>, ...GroupsFromHandlers<InferredRest>]
			: never;

type RemoveGroupTags<GenericTag extends string> = GenericTag extends `[${string}]${infer InferredRest}`
	? RemoveGroupTags<InferredRest>
	: GenericTag;

type GroupShape<
	GenericGroups extends GroupHandlerInput,
> = GenericGroups extends ObjectTagGroupHandler
	? GenericGroups["shape"]
	: GenericGroups extends readonly []
		? {}
		: GenericGroups extends readonly [
			infer InferredFirst extends GroupHandlerInput,
			...infer InferredRest extends readonly GroupHandlerInput[],
		]
			? DObject.Assign<GroupShape<InferredFirst>, GroupShape<InferredRest>>
			: never;

type GroupedObject<
	GenericName extends string,
	GenericGroups extends GroupHandlerInput,
	GenericShape extends DDataStructure.ShapeObjectStructure,
> = (
	& ObjectTag<`${ComputeGroupTag<DArray.Coalescing<GroupsFromHandlers<GenericGroups>>>}${GenericName}`>
	& DDataStructure.ShapeObjectStructureValue<
		DObject.Assign<GroupShape<GenericGroups>, GenericShape>
	>
);

export function createTaggedObjectWithGroup<
	GenericTaggedObject extends ObjectTag,
>(
	name: RemoveGroupTags<GetTagValue<GenericTaggedObject>>,
): <
	const GenericGroups extends GroupHandlerInput,
	GenericShape extends DDataStructure.ShapeObjectStructure,
>(
	groups: (
		& GenericGroups
		& (
			DCommon.IsEqual<
				GetTagValue<GenericTaggedObject>,
				GetTagValue<
					GroupedObject<
						RemoveGroupTags<GetTagValue<GenericTaggedObject>>,
						GenericGroups,
						{}
					>
				>
			> extends true
				? unknown
				: DCommon.ComputedTypeError<"Groups do not match.">
		)
	),
	shape: (
		& GenericShape
		& RequireTaggedObjectSameShape<
			GenericTaggedObject,
			ShapeTaggedObjectStructure<
				GroupedObject<string, GenericGroups, GenericShape>
			>
		>
	),
) => TaggedObjectStructure<GenericTaggedObject>;

export function createTaggedObjectWithGroup<
	GenericName extends string,
	const GenericGroups extends GroupHandlerInput,
	GenericShape extends DDataStructure.ShapeObjectStructure,
>(
	name: GenericName,
	groups: GenericGroups,
	shape: GenericShape,
): TaggedObjectStructure<GroupedObject<GenericName, GenericGroups, GenericShape>>;

export function createTaggedObjectWithGroup(
	...args: [name: string]
		| [name: string, groups: GroupHandlerInput, shape: DDataStructure.ShapeObjectStructure]
): any {
	if (args.length === 1) {
		const [name] = args;
		return (groups: GroupHandlerInput, shape: DDataStructure.ShapeObjectStructure) => createTaggedObjectWithGroup(
			name,
			groups,
			shape,
		);
	}

	const [name, groups, shape] = args;
	const flatGroups = DArray.flat(DArray.coalescing(groups), Infinity) as readonly ObjectTagGroupHandler[];
	let tag = "";
	let composedShape: DDataStructure.ShapeObjectStructure = {};

	for (const group of flatGroups) {
		if (!DString.includes(tag, `[${group.name}]`)) {
			tag = `${tag}[${group.name}]`;
		}
		composedShape = {
			...composedShape,
			...group.shape,
		};
	}

	return createTaggedObject(`${tag}${name}`, {
		...composedShape,
		...shape,
	});
}

import type * as DCommon from "@scripts/common";
import type * as DDataStructure from "@scripts/dataStructure";
import type * as DKind from "@scripts/kind";
import { createNewType, type ForbiddenTopLevelNewType, type NewTypeStructure } from "../newType";
import { createEntity, type ForbiddenMissingNewTypeInEntityShape } from "./helper";
import { type EntityStructure } from "./base";
import { createKind } from "../kind";
import { createTaggedObject, type GetTagValue, type ObjectTag, type RequireTaggedObjectSameShape, type ShapeTaggedObjectStructure, type TaggedObjectStructure } from "../taggedObject";

export const namespaceKind = createKind("namespace");

export interface EntityNamespace<
	GenericEntityName extends Capitalize<string> = Capitalize<string>,
> extends DKind.Kind<typeof namespaceKind> {
	readonly name: GenericEntityName;

	createTaggedObject<
		GenericTaggedObject extends ObjectTag<`${GenericEntityName}${string}`>,
	>(
		name: GetTagValue<GenericTaggedObject> extends `${GenericEntityName}${infer InferredName}`
			? InferredName
			: never,
	): <
		GenericShape extends ShapeTaggedObjectStructure<GenericTaggedObject>,
	>(
		shape: (
			& GenericShape
			& RequireTaggedObjectSameShape<GenericTaggedObject, GenericShape>
		),
	) => TaggedObjectStructure<GenericTaggedObject>;

	createTaggedObject<
		GenericTaggedObject extends ObjectTag<`${GenericEntityName}${string}`>,
		GenericName extends string = never,
		GenericShape extends DDataStructure.ShapeObjectStructure = never,
	>(
		name: (
			| (GetTagValue<GenericTaggedObject> extends `${GenericEntityName}${infer InferredName}`
				? InferredName
				: never)
			| GenericName
		),
		shape: ShapeTaggedObjectStructure<GenericTaggedObject> | GenericShape,
	): TaggedObjectStructure<
		ObjectTag<`${GenericEntityName}${string}`> extends GenericTaggedObject
			? (
				& ObjectTag<`${GenericEntityName}${GenericName}`>
				& DDataStructure.ShapeObjectStructureValue<GenericShape>
			)
			: GenericTaggedObject
	>;

	createNewType<
		GenericName extends Capitalize<string>,
		GenericStructure extends DDataStructure.Structure,
		const GenericNewTypeConstraint extends readonly DDataStructure.Constraint<
			DDataStructure.StructureValue<GenericStructure>
		>[] = readonly [],
	>(
		name: (
			& GenericName
			& DCommon.NeverCoalescing<
				ForbiddenTopLevelNewType<
					DDataStructure.StructureValue<GenericStructure>
				>,
				unknown
			>
		),
		structure: GenericStructure,
		newTypeConstraints?: GenericNewTypeConstraint,
	): NewTypeStructure<
		`${GenericEntityName}${GenericName}`,
		DDataStructure.StructureValue<GenericStructure>,
		GenericNewTypeConstraint
	>;

	createEntity<
		GenericShape extends DDataStructure.ShapeObjectStructure,
	>(
		shape: () => (
			& GenericShape
			& DCommon.NeverCoalescing<
				ForbiddenMissingNewTypeInEntityShape<
					DDataStructure.ShapeObjectStructureValue<GenericShape>
				>,
				unknown
			>
		)
	): EntityStructure<
		GenericEntityName,
		DDataStructure.ShapeObjectStructureValue<GenericShape>
	>;
}

export function createEntityNamespace<
	GenericName extends Capitalize<string>,
>(entityName: GenericName): EntityNamespace<GenericName> {
	return {
		name: entityName,
		createTaggedObject: (...args: [string] | [string, DDataStructure.ShapeObjectStructure]): any => {
			if (args.length === 1) {
				return createTaggedObject(`${entityName}${args[0]}`);
			}

			return createTaggedObject(`${entityName}${args[0]}`, args[1]);
		},
		createNewType: (
			name,
			structure,
			newTypeConstraints = [] as never,
		) => createNewType(
			`${entityName}${name}` as never,
			structure,
			newTypeConstraints,
		),
		createEntity: (
			shape,
		) => createEntity(
			entityName,
			shape,
		),
		[namespaceKind.runTimeKey]: null,
	} satisfies DKind.Remove<EntityNamespace> as never;
}

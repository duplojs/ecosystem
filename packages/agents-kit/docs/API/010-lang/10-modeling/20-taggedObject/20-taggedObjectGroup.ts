/**
 * @title DModeling — TaggedObjectGroup
 *
 * Déclarer des groupes, composer leurs propriétés et sélectionner les TaggedObject qui les portent.
 */
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DModeling from "@duplojs/lang/modeling";

const identity = DModeling.createObjectTagGroup("identity", {
	userId: DDataStructure.number(),
});
const ownership = DModeling.createObjectTagGroup("ownership", {
	accountId: DDataStructure.number(),
});

type IdentityGroup = DModeling.GetObjectTagGroup<typeof identity>;
type OwnershipGroup = DModeling.GetObjectTagGroup<typeof ownership>;

type _CheckIdentityGroup = DCommon.ExpectType<
	IdentityGroup,
	DModeling.ObjectTagGroup<"identity", { readonly userId: number }>,
	"strict"
>;
type _CheckOwnershipGroup = DCommon.ExpectType<
	OwnershipGroup,
	DModeling.ObjectTagGroup<"ownership", { readonly accountId: number }>,
	"strict"
>;

// Le handler runtime et le type utilisable dans ObjectTagWithGroup sont deux niveaux distincts.
// Appeler le constructeur directement conserve l'inférence du contrat.
const declaredShape = {
	name: DDataStructure.string(),
};
const declared = DModeling.createObjectTagGroup("declared", declaredShape);
type _CheckDeclaredShape = DCommon.ExpectType<typeof declared.shape, typeof declaredShape, "strict">;

interface UserGroup extends DModeling.ObjectTagGroup<"user", {
	readonly userId: number;
	readonly label: string;
}> {}

// La forme curried permet de fixer un groupe déclaré avant d'inférer sa shape.
// L'appel reste direct : cette déclaration ne doit pas être placée dans un pipe.
const userGroup = DModeling.createObjectTagGroup<UserGroup>("user")({
	userId: DDataStructure.number(),
	label: DDataStructure.string(),
});
type _CheckUserGroup = DCommon.ExpectType<
	DModeling.GetObjectTagGroup<typeof userGroup>,
	UserGroup,
	"strict"
>;

const structure = DModeling.createTaggedObjectWithGroup(
	"created",
	[identity, ownership],
	{
		createdAt: DDataStructure.string(),
	},
);
const value = structure.new({
	userId: 1,
	accountId: 2,
	createdAt: "2026-12-24",
});

type _CheckValue = DCommon.ExpectType<
	typeof value,
	DModeling.ObjectTag<"[identity][ownership]created"> & {
		readonly userId: number;
		readonly accountId: number;
		readonly createdAt: string;
	},
	"strict"
>;
type _CheckName = DCommon.ExpectType<
	typeof structure.name,
	"[identity][ownership]created",
	"strict"
>;

interface DeclaredCreated extends DModeling.ObjectTagWithGroup<"created", readonly [
	DModeling.GetObjectTagGroup<typeof identity>,
	DModeling.GetObjectTagGroup<typeof ownership>,
]> {
	readonly createdAt: string;
}

const DeclaredCreatedStructure = DModeling.createTaggedObjectWithGroup<DeclaredCreated>("created")(
	[identity, ownership],
	{
		createdAt: DDataStructure.string(),
	},
);
type _CheckDeclaredCreatedStructure = DCommon.ExpectType<
	DDataStructure.StructureValue<typeof DeclaredCreatedStructure>,
	DeclaredCreated,
	"strict"
>;

interface SelectionUserGroup extends DModeling.ObjectTagGroup<"user", { readonly userId: string }> {}
interface SelectionCreatedGroup extends DModeling.ObjectTagGroup<"created"> {}
interface UserCreated extends DModeling.ObjectTagWithGroup<"event", readonly [SelectionUserGroup, SelectionCreatedGroup]> {}
interface UserDeleted extends DModeling.ObjectTagWithGroup<"event", readonly [SelectionUserGroup]> {}

type Event = UserCreated | UserDeleted;
declare const event: Event;

if (DModeling.hasTagGroup(event, "user")) {
	type _CheckEvent = DCommon.ExpectType<typeof event, UserCreated | UserDeleted, "strict">;
}

declare const events: readonly Event[];
const creations = DCommon.pipe(
	events,
	DArray.filter(DModeling.hasTagGroup("created")),
);
type _CheckCreations = DCommon.ExpectType<typeof creations, readonly UserCreated[], "strict">;

// hasTagGroup est un predicate unaire, contrairement aux constructeurs déclaratifs,
// et peut donc être utilisé comme étape d'un pipe.

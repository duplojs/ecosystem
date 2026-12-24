/**
 * @title Groupes de TaggedObject.
 *
 * Partager des appartenances et composer des propriétés distinctes sur un même TaggedObject.
 */
import type * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DModeling from "@duplojs/lang/modeling";

// Un handler de groupe conserve sa shape runtime. GetObjectTagGroup restitue le type
// ObjectTagGroup correspondant pour les contrats explicites.
const identity = DModeling.createObjectTagGroup("identity", {
	userId: DDataStructure.number(),
});
const ownership = DModeling.createObjectTagGroup("ownership", {
	accountId: DDataStructure.number(),
});

type IdentityGroup = DModeling.GetObjectTagGroup<typeof identity>;
type OwnershipGroup = DModeling.GetObjectTagGroup<typeof ownership>;

type Created = DModeling.ObjectTagWithGroup<"created", readonly [IdentityGroup, OwnershipGroup]>;

const created = DModeling.taggedObject<Created>("[identity][ownership]created", {
	userId: 1,
	accountId: 2,
});
type _CheckCreated = DCommon.ExpectType<
	typeof created,
	Created,
	"strict"
>;

// Chaque groupe peut apporter des propriétés différentes. Leur composition produit
// une seule forme qui contient toutes les propriétés déclarées.
const structure = DModeling.createTaggedObjectWithGroup("created", [identity, ownership], {
	createdAt: DDataStructure.string(),
});
const hydrated = structure.new({
	userId: 1,
	accountId: 2,
	createdAt: "2026-12-24",
});

// Les constructeurs déclaratifs ne sont pas des transformations de données.
// conserve l'inférence nécessaire au contrat typé.
// hasTagGroup est en revanche un predicate unaire, adapté à la sélection dans un pipe.

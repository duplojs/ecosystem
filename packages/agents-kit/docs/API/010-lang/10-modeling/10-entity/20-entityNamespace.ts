/**
 * @title DModeling — EntityNamespace
 *
 * Déclarer des TaggedObject et des TaggedObject groupés avec le préfixe d'un EntityNamespace.
 */
import type * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DModeling from "@duplojs/lang/modeling";

const namespace = DModeling.createEntityNamespace("User");

interface Created extends DModeling.ObjectTag<"UserCreated"> {
	readonly name: string;
}

const structure = namespace.createTaggedObject<Created>("Created", {
	name: DDataStructure.string(),
});
const curriedStructure = namespace.createTaggedObject<Created>("Created")({
	name: DDataStructure.string(),
});

type _CheckStructure = DCommon.ExpectType<
	typeof structure,
	DModeling.TaggedObjectStructure<Created>,
	"strict"
>;
type _CheckCurriedStructure = DCommon.ExpectType<
	typeof curriedStructure,
	DModeling.TaggedObjectStructure<Created>,
	"strict"
>;

const identity = DModeling.createObjectTagGroup("identity", {
	userId: DDataStructure.number(),
});

interface GroupedCreated extends DModeling.ObjectTagWithGroup<"UserCreated", readonly [
	DModeling.GetObjectTagGroup<typeof identity>,
]> {
	readonly label: string;
}

const groupedStructure = namespace.createTaggedObjectWithGroup(
	"Created",
	identity,
	{
		label: DDataStructure.string(),
	},
);

// La forme curried fixe le contrat Created puis infère la shape. Elle est appelée
// directement et ne doit pas être utilisée comme étape d'un pipe.
const curriedGroupedStructure = namespace.createTaggedObjectWithGroup<GroupedCreated>("Created")(
	[identity],
	{
		label: DDataStructure.string(),
	},
);

type _CheckGroupedStructureName = DCommon.ExpectType<
	typeof groupedStructure.name,
	"[identity]UserCreated",
	"strict"
>;
type _CheckCurriedGroupedStructure = DCommon.ExpectType<
	typeof curriedGroupedStructure,
	DModeling.TaggedObjectStructure<GroupedCreated>,
	"strict"
>;

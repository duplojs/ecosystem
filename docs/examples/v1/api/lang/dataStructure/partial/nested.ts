import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const profile = DDataStructure.object({
	name: DDataStructure.string(),
	contact: DDataStructure.object({ email: DDataStructure.string() }),
});
type Profile = DDataStructure.StructureValue<typeof profile>;
//   ^?

const profileUpdate = DDataStructure.partial(profile);
type ProfileUpdate = DDataStructure.StructureValue<typeof profileUpdate>;
//   ^?

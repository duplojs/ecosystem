import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const profile = DDataStructure.object({
	name: DDataStructure.string(),
	email: DDataStructure.string(),
});
void profile;
//   ^?

const profileUpdate = DDataStructure.partial(profile);
//    ^?

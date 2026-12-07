import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const user = DDataStructure.object({
	name: DDataStructure.string(),
	email: DDataStructure.string(),
});
void user;
//   ^?

const savedUser = DDataStructure.extend(user, {
	id: DDataStructure.number(),
});
void savedUser;
//   ^?

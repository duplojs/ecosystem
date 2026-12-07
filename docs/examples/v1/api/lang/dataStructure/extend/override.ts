import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const registration = DDataStructure.object({
	name: DDataStructure.string(),
	role: DDataStructure.string(),
});
void registration;
//   ^?

const administrator = DDataStructure.extend(registration, {
	role: DDataStructure.literal("admin"),
});
void administrator;
//   ^?

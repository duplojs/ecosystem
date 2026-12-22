import { createPresetChecker, useCheckerBuilder } from "@duplojs/http";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DEither from "@duplojs/lang/either";
import type * as DString from "@duplojs/lang/string";

const userStructure = DDataStructure.object({
	id: DDataStructure.string([DDataStructure.uuid()]),
	name: DDataStructure.string(),
	email: DDataStructure.string([DDataStructure.email()]),
});

export type User = DDataStructure.StructureValue<typeof userStructure>;

declare function findOneUser(id: string & DString.Uuid): Promise<DEither.Maybe<User>>;

// Adapter la capacité applicative déclarée ci-dessus avant exécution.
export const userExist = useCheckerBuilder()
	.handler(
		async(input: string & DString.Uuid, { output }) => {
			const result = await findOneUser(input);

			return DEither.matchInformation(result, {
				some: (user) => output("user.find", user),
				none: () => output("user.notfound", null),
			});
		},
	);

export const requireExistingUser = createPresetChecker(userExist, {
	result: "user.find",
	otherwise: ({ response }) => response.notFound("user.notfound"),
});


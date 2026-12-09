import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";

export namespace User {
	const namespace = DModeling.createEntityNamespace("User");

	export const Age = namespace.createNewType(
		"Age",
		DDataStructure.number(),
	);

	export const Loans = namespace.createNewType(
		"Loans",
		DDataStructure.number(),
	);

	export const Entity = namespace.createEntity(
		() => ({
			age: Age,
			loans: Loans,
		}),
	);
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
}

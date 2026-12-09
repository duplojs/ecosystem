import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";

export namespace Client {
	const namespace = DModeling.createEntityNamespace("Client");

	export const Id = namespace.createNewType("Id", DDataStructure.string());
	export type Id = DDataStructure.StructureValue<typeof Id>;

	export const Entity = namespace.createEntity(() => ({
		id: Id,
	}));
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
}

import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";

export namespace Customer {
	const namespace = DModeling.createEntityNamespace("Customer");

	export const Name = namespace.createNewType(
		"Name",
		DDataStructure.string(),
	);
	export type Name = DDataStructure.StructureValue<typeof Name>;

	export const Entity = namespace.createEntity(
		() => ({
			name: Name,
		}),
	);
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
}

export namespace Supplier {
	const namespace = DModeling.createEntityNamespace("Supplier");

	export const Company = namespace.createNewType(
		"Company",
		DDataStructure.string(),
	);
	export type Company = DDataStructure.StructureValue<typeof Company>;

	export const Entity = namespace.createEntity(
		() => ({
			company: Company,
		}),
	);
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
}

export namespace Partner {
	const namespace = DModeling.createEntityNamespace("Partner");

	export const Name = namespace.createNewType(
		"Name",
		DDataStructure.string(),
	);
	export type Name = DDataStructure.StructureValue<typeof Name>;

	export const Entity = namespace.createEntity(
		() => ({
			name: Name,
		}),
	);
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
}

export type Contact = Customer.Entity | Supplier.Entity | Partner.Entity;

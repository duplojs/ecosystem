import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";

export namespace Book {
	const namespace = DModeling.createEntityNamespace("Book");

	export const Id = namespace.createNewType("Id", DDataStructure.string());
	export type Id = DDataStructure.StructureValue<typeof Id>;

	export const Title = namespace.createNewType("Title", DDataStructure.string());
	export type Title = DDataStructure.StructureValue<typeof Title>;

	export const Entity = namespace.createEntity(() => ({
		id: Id,
		title: Title,
	}));
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
}

export function renameBook(book: Book.Entity, title: Book.Title) {
	return Book.Entity.update(book, { title });
}

import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

export namespace Book {
	const namespace = DModeling.createEntityNamespace("Book");

	export const Id = namespace.createNewType("Id", DDataStructure.string(), [
		DDataStructure.uuid(),
	]);
	export const Title = namespace.createNewType("Title", DDataStructure.string(), [
		DDataStructure.minCharacters(1),
		DDataStructure.maxCharacters(150),
	]);
	export const Author = namespace.createNewType("Author", DDataStructure.string(), [
		DDataStructure.minCharacters(1),
	]);
	export const PublishedAt = namespace.createNewType("PublishedAt", DDataStructure.date());

	export type Id = DDataStructure.StructureValue<typeof Id>;
	export type Title = DDataStructure.StructureValue<typeof Title>;
	export type Author = DDataStructure.StructureValue<typeof Author>;
	export type PublishedAt = DDataStructure.StructureValue<typeof PublishedAt>;

	export const Entity = namespace.createEntity(() => ({
		id: Id,
		title: Title,
		authors: DDataStructure.array(Author),
		publishedAt: PublishedAt,
	}));
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
	//          ^?
}

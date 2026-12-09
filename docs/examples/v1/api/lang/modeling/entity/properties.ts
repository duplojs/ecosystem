// @filename: examples/v1/api/lang/modeling/entity/properties.ts
// ---cut---
import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import { Book } from "./book";

namespace Library {
	const namespace = DModeling.createEntityNamespace("Library");

	const Name = namespace.createNewType("Name", DDataStructure.string());

	const Available = DModeling.createTaggedObject("Available", {});
	const Borrowed = DModeling.createTaggedObject("Borrowed", {});

	export const Entity = namespace.createEntity(() => ({
		name: Name,
		books: DDataStructure.array(Book.Entity),
		contact: DDataStructure.object({
			name: Book.Author,
		}),
		featured: DDataStructure.nullable(Book.Id),
		state: DDataStructure.union([Available, Borrowed]),
	}));
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
}

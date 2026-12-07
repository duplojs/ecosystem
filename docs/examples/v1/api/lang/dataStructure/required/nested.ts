import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const draft = DDataStructure.object({
	title: DDataStructure.optional(DDataStructure.string()),
	author: DDataStructure.optional(DDataStructure.object({
		name: DDataStructure.optional(DDataStructure.string()),
	})),
});
type Draft = DDataStructure.StructureValue<typeof draft>;
//   ^?

const publishedArticle = DDataStructure.required(draft);
type PublishedArticle = DDataStructure.StructureValue<typeof publishedArticle>;
//   ^?

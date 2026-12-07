import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const draft = DDataStructure.object({
	title: DDataStructure.optional(DDataStructure.string()),
	body: DDataStructure.optional(DDataStructure.string()),
});
void draft;
//   ^?

const publishedArticle = DDataStructure.required(draft);
//    ^?

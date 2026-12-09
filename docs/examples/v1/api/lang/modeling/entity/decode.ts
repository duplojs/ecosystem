// @filename: examples/v1/api/lang/modeling/entity/decode.ts
// ---cut---
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";
import { Book } from "./book";

const result = Book.Entity.decodeMap(DDataStructure.codecsJson, {
	id: "550e8400-e29b-41d4-a716-446655440000",
	title: "Domain Modeling",
	authors: ["Alice"],
	publishedAt: "date1704067200000+",
});
const book = DEither.unwrapRightOrThrow(result);
const publishedAt = book.publishedAt;
//    ^?

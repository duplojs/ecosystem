// @filename: examples/v1/api/lang/modeling/entity/map.ts
// ---cut---
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DEither from "@duplojs-v1/lang/either";
import { Book } from "./book";

const result = Book.Entity.map({
	id: "550e8400-e29b-41d4-a716-446655440000",
	title: "Domain Modeling",
	authors: ["Alice"],
	publishedAt: DChrono.createDate("2024-01-01"),
});

if (DEither.hasInformation(result, "map-success")) {
	const book = DEither.unwrapRightOrThrow(result);
	//    ^?
}

const rejected = Book.Entity.map({
	id: "550e8400-e29b-41d4-a716-446655440000",
	title: "",
	authors: ["Alice"],
	publishedAt: DChrono.createDate("2024-01-01"),
});
// rejected: Left "map-error", the title is empty

// @filename: examples/v1/api/lang/modeling/entity/new.ts
// ---cut---
import { Book } from "./book";

declare const id: Book.Id;
declare const title: Book.Title;
declare const author: Book.Author;
declare const publishedAt: Book.PublishedAt;

const book = Book.Entity.new({
	id,
	title,
	authors: [author],
	publishedAt,
});
void book;
//   ^?

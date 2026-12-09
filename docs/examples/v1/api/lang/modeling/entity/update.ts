// @filename: examples/v1/api/lang/modeling/entity/update.ts
// ---cut---
import { Book } from "./book";

declare const book: Book.Entity;
declare const correctedTitle: Book.Title;

const corrected = Book.Entity.update(
	book,
	{
		title: correctedTitle,
	},
);
void corrected;
//   ^?

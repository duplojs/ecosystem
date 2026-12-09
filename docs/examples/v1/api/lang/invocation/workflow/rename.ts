import * as DInvocation from "@duplojs-v1/lang/invocation";
import { type Book, renameBook } from "./book";

export const renameBookWorkflow = DInvocation.createWorkflow(
	({ resolve, commit }) => function *(
		id: string,
		title: Book.Title,
	) {
		const book = yield *resolve("book", id).expect<Book.Entity>();

		const renamedBook = renameBook(book, title);

		yield *commit("book", renamedBook);

		return renamedBook;
	},
);

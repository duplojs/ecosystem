import * as DInvocation from "@duplojs-v1/lang/invocation";
import type { Book } from "./book";

declare function archiveBook(book: Book.Entity): Book.Entity;

export const archiveShelf = DInvocation.createWorkflow(
	({ iterate, commit }) => function *(shelfId: string) {
		yield *iterate("books", shelfId)(function *(book: Book.Entity) {
			const archivedBook = archiveBook(book);

			yield *commit("book", archivedBook);
		});

		return shelfId;
	},
);

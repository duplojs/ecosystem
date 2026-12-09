import * as DInvocation from "@duplojs-v1/lang/invocation";
import type * as DEither from "@duplojs-v1/lang/either";
import type { Book } from "./book";
import { archiveShelf } from "./archive";

declare function findShelfBooks(shelfId: string): AsyncIterable<Book.Entity>;
declare function saveBook(book: Book.Entity): Promise<
	| DEither.Ok
	| DEither.Left<"save-failed", string>
>;

const result = await DInvocation.consumeWorkflow(
	archiveShelf("fiction"),
	{
		"iterate/books": {
			getIterator: findShelfBooks,
			concurrency: 2,
		},
		"commit/book": saveBook,
	},
);
void result;
//    ^?

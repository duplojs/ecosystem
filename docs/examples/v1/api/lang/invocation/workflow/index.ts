import * as DInvocation from "@duplojs-v1/lang/invocation";
import type * as DEither from "@duplojs-v1/lang/either";
import type { Book } from "./book";
import { renameBookWorkflow } from "./rename";

declare const newTitle: Book.Title;

declare function findBook(id: string): Promise<
	| DEither.Success<Book.Entity>
	| DEither.Left<"book-not-found", string>
>;
declare function saveBook(book: Book.Entity): Promise<
	| DEither.Ok
	| DEither.Left<"save-failed", string>
>;

const result = await DInvocation.consumeWorkflow(
	renameBookWorkflow("42", newTitle),
	{
		"resolve/book": findBook,
		"commit/book": saveBook,
	},
);
void result;
//    ^?

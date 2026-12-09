import * as DInvocation from "@duplojs-v1/lang/invocation";
import * as DEither from "@duplojs-v1/lang/either";
import type { Book } from "./book";

declare const book: Book.Entity;
function saveBook(book: Book.Entity) {
	return DEither.left("save-failed", book.id);
}

declare function notifyCatalog(book: Book.Entity): Promise<DEither.Ok>;

const resolver = DInvocation.createResolver(book)<["notify"]>();

const result = await resolver.runAndResolve(
	saveBook,
	{ notify: notifyCatalog },
	(error, book) => ({
		bookId: book.id,
		error,
	}),
);
void result;
//    ^?

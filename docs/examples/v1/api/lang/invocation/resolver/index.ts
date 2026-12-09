import * as DInvocation from "@duplojs-v1/lang/invocation";
import type * as DEither from "@duplojs-v1/lang/either";
import type { Book } from "./book";

declare const book: Book.Entity;
declare function saveBook(book: Book.Entity): Promise<DEither.Ok>;
declare function notifyCatalog(book: Book.Entity): Promise<DEither.Ok>;

const resolver = DInvocation.createResolver(book)<["save", "notify"]>();

const result = await resolver.resolve({
	save: saveBook,
	notify: notifyCatalog,
});
void result;
//    ^?

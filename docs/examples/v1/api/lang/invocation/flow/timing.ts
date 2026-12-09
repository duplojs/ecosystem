import * as DInvocation from "@duplojs-v1/lang/invocation";

declare function findBooks(query: string): Promise<string[]>;

const searchBooks = DInvocation.flow(
	DInvocation.debounce<string>("300ms"),
	findBooks,
);

const firstSearch = searchBooks("type");
const lastSearch = searchBooks("typescript");

const firstResult = await firstSearch;
//    ^?

const lastResult = await lastSearch;
//    ^?

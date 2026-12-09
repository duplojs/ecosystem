import * as DInvocation from "@duplojs-v1/lang/invocation";

declare function findBooks(query: string, signal: AbortSignal): Promise<string[]>;

const searchBooks = DInvocation.flow(
	DInvocation.aborter(
		(query: string, controller) => findBooks(query, controller.signal),
		{ timeout: "5s" },
	),
);

const previousSearch = searchBooks("type");
const latestSearch = searchBooks("typescript");

const previousResult = await previousSearch;
//    ^?

const latestResult = await latestSearch;
//    ^?

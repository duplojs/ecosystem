import * as DInvocation from "@duplojs-v1/lang/invocation";
import * as DString from "@duplojs-v1/lang/string";
import * as DEither from "@duplojs-v1/lang/either";

declare function findBooks(query: string): Promise<string[]>;

const searchBooks = DInvocation.flow(
	(query: string) => DString.trim(query),
	DInvocation.filter(
		(query) => DString.length(query) > 0
			? DEither.success(query)
			: DEither.left("empty-query", query),
	),
	findBooks,
);

const rejected = await searchBooks("   ");
//    ^?

const found = await searchBooks("TypeScript");
//    ^?

import * as DInvocation from "@duplojs-v1/lang/invocation";
import * as DString from "@duplojs-v1/lang/string";

interface SearchRequest {
	query: string;
	language: string;
}

declare function findBooks(query: string): Promise<string[]>;

const searchBooks = DInvocation.flow(
	(request: SearchRequest) => DString.trim(request.query),
	findBooks,
	(books, request) => ({
		language: request.language,
		books,
	}),
);

const result = await searchBooks({
	query: "  TypeScript  ",
	language: "en",
});
void result;
//    ^?

// @errors: 2345
import type * as DInvocation from "@duplojs-v1/lang/invocation";

interface Book {
	id: string;
	title: string;
}

declare function findAvailableBook(
	id: string,
): Promise<Book & DInvocation.Evidence<"available">>;

declare function reserveBook(
	book: DInvocation.GetEvidenceResult<typeof findAvailableBook, "available">,
): void;

declare const ordinaryBook: Book;

// @ts-expect-error The same structure does not prove availability.
reserveBook(ordinaryBook);

const availableBook = await findAvailableBook("42");
//    ^?
reserveBook(availableBook);

import * as DInvocation from "@duplojs-v1/lang/invocation";

interface Book {
	id: string;
	title: string;
	available: boolean;
}

function findAvailableBook(book: Book) {
	if (!book.available) {
		return undefined;
	}
	return DInvocation.appendEvidence(book, "available");
}

const book: Book = {
	id: "42",
	title: "Dune",
	available: true,
};

const result = findAvailableBook(book);
//    ^?

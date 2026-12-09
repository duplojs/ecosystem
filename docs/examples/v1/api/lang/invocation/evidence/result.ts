import * as DInvocation from "@duplojs-v1/lang/invocation";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DEither from "@duplojs-v1/lang/either";

interface Book {
	id: string;
	title: string;
}
function checkAvailability(book: Book, available: boolean) {
	return available
		? DInvocation.evidenceResult("available", book)
		: DInvocation.evidenceResult("unavailable", book);
}
type AvailableBook = DInvocation.GetEvidenceResult<typeof checkAvailability, "available">;
function reserveBook(book: AvailableBook) {
	return `Reserved: ${book.title}`;
}

type RequiredBook = DInvocation.GetEvidenceParameters<typeof reserveBook, "available">;
const book: Book = {
	id: "42",
	title: "Dune",
};
const checked = DCommon.pipe(
	checkAvailability(book, true),
	DEither.keepAsRightByInformation("available"),
	DEither.unwrapRight,
);
if (!DEither.isLeft(checked)) {
	const available: RequiredBook = checked;
	// "Reserved: Dune"
	const confirmation = reserveBook(available);
}

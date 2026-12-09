import * as DInvocation from "@duplojs-v1/lang/invocation";
import type * as DEither from "@duplojs-v1/lang/either";
import type { Book } from "./book";

export type Notify = DInvocation.SignedFunction<
	"notify-book",
	(book: Book.Entity) => DEither.Ok
>;

const notifyBook = DInvocation.createWorkflow(
	({ commit }) => function *(book: Book.Entity) {
		yield *commit("notification", book).withSignature<Notify>();
	},
);

export const publish = DInvocation.createWorkflow(
	({ breakIfLeft }) => function *(
		input: DEither.Success<Book.Entity> | DEither.Left<"invalid-book">,
	) {
		const validBook = yield *breakIfLeft(input);

		yield *notifyBook(validBook);

		return validBook;
	},
);


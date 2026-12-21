import * as DInvocation from "@duplojs/lang/invocation";
import * as DEither from "@duplojs/lang/either";
import { BookRepositoryPort } from "../../business/applications/ports";
import * as DCommon from "@duplojs/lang/common";
import { Book } from "../../business";

export const bookRepository = BookRepositoryPort.createImplementation({
	findById: (id) => Promise.resolve(DEither.none()),
	generateId: DInvocation.withAdditionalResult(() => DCommon.pipe(
		"550e8400-e29b-41d4-a716-446655440000",
		Book.Id.map,
		DEither.whenIsLeftOtherwise(
			() => DEither.left("book-id-generation-failed", "Invalid generated identifier"),
			(result) => DCommon.pipe(
				result,
				DEither.unwrapRight,
				DInvocation.appendEvidence("generated"),
			),
		),
	)),
	save: (entity) => Promise.resolve(entity),
	rankAvailability: DInvocation.signedFunction(
		"rankAvailability",
		async(book) => {

		},
	),
	titleIsAlreadyRegistered: (title) => Promise.resolve(
		DInvocation.evidenceResult("title-already-registered", title),
	),
});

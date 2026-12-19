import * as DInvocation from "@duplojs/lang/invocation";
import { createBook, type Book } from "../../domains";
import * as DEither from "@duplojs/lang/either";
import { BookRepositoryPort } from "../ports";
import * as DCommon from "@duplojs/lang/common";

export const CreateBookUseCase = DInvocation.createReader(
	{
		BookRepositoryPort,
	},
	({
		bookRepository,
	}) => (
		params: {
			title: Book.Title;
		},
	) => DEither.rightAsyncPipe(
		DEither.asyncGroup({
			title: () => DCommon.asyncPipe(
				bookRepository.titleIsAlreadyRegistered(params.title),
				DEither.keepAsRightByInformation("title-not-registered"),
			),
			id: () => DEither.rightPipe(bookRepository.generateId(), DEither.success),
		}),
		({ id, title }) => DInvocation.consumeWorkflow(
			createBook({
				id,
				title,
			}),
			{ "commit/book": bookRepository.save },
		),
	),
);

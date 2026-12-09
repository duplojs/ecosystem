// @filename: examples/v1/api/lang/invocation/reader/useCases-view.ts
// ---cut---
import * as DInvocation from "@duplojs-v1/lang/invocation";
import { BookRepositoryPort } from "./business";

export const FindBookTitleUseCase = DInvocation.createReader(
	{ BookRepositoryPort },
	({ bookRepository }) => (id: string) => bookRepository.findTitle(id),
);

export const DescribeBookUseCase = DInvocation.createReader(
	{ FindBookTitleUseCase },
	({ findBookTitleUseCase }) => async(id: string) => {
		const title = await findBookTitleUseCase(id);
		return title
			? `Book: ${title}`
			: "Book not found";
	},
);

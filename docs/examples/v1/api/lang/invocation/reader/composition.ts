// @filename: examples/v1/api/lang/invocation/reader/composition.ts
// ---cut---
import * as DInvocation from "@duplojs-v1/lang/invocation";
import { FindBookTitleUseCase } from "./useCases";

const DescribeBookUseCase = DInvocation.createReader(
	{ FindBookTitleUseCase },
	({ findBookTitleUseCase }) => async(id: string) => {
		const title = await findBookTitleUseCase(id);
		return title
			? `Book: ${title}`
			: "Book not found";
	},
);

// @filename: examples/v1/api/lang/invocation/reader/resolve.ts
// ---cut---
import * as DInvocation from "@duplojs-v1/lang/invocation";
import { bookRepository } from "./infrastructure";
import { DescribeBookUseCase, FindBookTitleUseCase } from "./useCases";

const useCases = DInvocation.resolveReaders(
	{
		FindBookTitleUseCase,
		DescribeBookUseCase,
	},
	{ bookRepository },
);

// "Dune"
const title = await useCases.findBookTitleUseCase("42");
// "Book: Dune"
const description = await useCases.describeBookUseCase("42");

const describeWithAlternative = DescribeBookUseCase.run({
	bookRepository,
	findBookTitleUseCase: () => Promise.resolve("Alternative title"),
});
// "Book: Alternative title"
const alternative = await describeWithAlternative("42");

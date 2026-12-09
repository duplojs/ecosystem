// @filename: examples/v1/api/lang/invocation/port/useCase.ts
// ---cut---
import * as DInvocation from "@duplojs-v1/lang/invocation";
import { BookRepositoryPort } from "./bookRepositoryPort";

const FindBookTitleUseCase = DInvocation.createReader(
	{ BookRepositoryPort },
	({ bookRepository }) => (id: string) => bookRepository.findTitle(id),
);

const bookRepository = BookRepositoryPort.createImplementation({
	findTitle: (id) => Promise.resolve(
		id === "42"
			? "Dune"
			: undefined,
	),
});

const findBookTitle = FindBookTitleUseCase.run({ bookRepository });
// "Dune"
const title = await findBookTitle("42");

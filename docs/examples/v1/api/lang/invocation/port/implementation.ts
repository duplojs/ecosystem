// @filename: examples/v1/api/lang/invocation/port/implementation.ts
// ---cut---
import { BookRepositoryPort } from "./bookRepositoryPort";

const bookRepository = BookRepositoryPort.createImplementation({
	findTitle: (id) => Promise.resolve(
		id === "42"
			? "Dune"
			: undefined,
	),
});

const title = await bookRepository.findTitle("42");
//    ^?

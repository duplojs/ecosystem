// @filename: examples/v1/api/lang/invocation/reader/infrastructure-view.ts
// ---cut---
import { BookRepositoryPort } from "./business";

export const bookRepository = BookRepositoryPort.createImplementation({
	findTitle: (id) => Promise.resolve(
		id === "42"
			? "Dune"
			: undefined,
	),
});

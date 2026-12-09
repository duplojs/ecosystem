// @filename: examples/v1/api/lang/invocation/withAdditionalResult/implementation.ts
// ---cut---
import * as DInvocation from "@duplojs-v1/lang/invocation";
import * as DEither from "@duplojs-v1/lang/either";
import { BookRepositoryPort } from "./bookRepositoryPort";

const bookRepository = BookRepositoryPort.createImplementation({
	findById: DInvocation.withAdditionalResult((id) => {
		if (id === "offline") {
			return Promise.resolve(DEither.left("storage-unavailable", id));
		}

		return Promise.resolve(
			id === "42"
				? {
					id,
					title: "Dune",
				}
				: undefined,
		);
	}),
});

const result = await bookRepository.findById("42");
//    ^?

// @filename: examples/v1/api/lang/invocation/withAdditionalResult.ts
// ---cut---
import * as DInvocation from "@duplojs-v1/lang/invocation";
import type * as DEither from "@duplojs-v1/lang/either";
import type { BookRepository } from "./withAdditionalResult/domain";

interface BookRepositoryPort extends DInvocation.AddAdditionalResultOnMethods<
	BookRepository,
	{
		findById: DEither.Left<"storage-unavailable", string>;
	}
> {}

const BookRepositoryPort = DInvocation.createPort<BookRepositoryPort>();

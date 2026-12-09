// @filename: examples/v1/api/lang/invocation/reader/index.ts
// ---cut---
import * as DInvocation from "@duplojs-v1/lang/invocation";
import { BookRepositoryPort } from "./business";

const FindBookTitleUseCase = DInvocation.createReader(
	{ BookRepositoryPort },
	({ bookRepository }) => (id: string) => bookRepository.findTitle(id),
);

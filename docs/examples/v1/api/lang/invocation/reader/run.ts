// @filename: examples/v1/api/lang/invocation/reader/run.ts
// ---cut---
import { bookRepository } from "./infrastructure";
import { FindBookTitleUseCase } from "./useCases";

const findBookTitle = FindBookTitleUseCase.run({ bookRepository });
// "Dune"
const title = await findBookTitle("42");
//    ^?

// @filename: examples/v1/api/lang/modeling/entity/check.ts
// ---cut---
import { Book } from "./book";

declare const value: unknown;

if (Book.Entity.is(value)) {
	const book = value;
	//    ^?
}

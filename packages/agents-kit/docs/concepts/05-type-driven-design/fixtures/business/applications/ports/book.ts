import * as DInvocation from "@duplojs/lang/invocation";
import type * as DEither from "@duplojs/lang/either";
import { type Book, type BookRepository } from "../../domains";

export interface BookRepositoryPort extends DInvocation.AddAdditionalResultOnMethods<
	BookRepository,
	{ generateId: DEither.Left<"book-id-generation-failed", string> }
> {
	save<
		GenericEntity extends Book.Entity & Book.Facts,
	>(entity: GenericEntity): Promise<GenericEntity>;
}

export const BookRepositoryPort = DInvocation.createPort<BookRepositoryPort>();

import * as DInvocation from "@duplojs-v1/lang/invocation";

export interface BookRepositoryPort {
	findTitle(id: string): Promise<string | undefined>;
}

export const BookRepositoryPort = DInvocation.createPort<BookRepositoryPort>();

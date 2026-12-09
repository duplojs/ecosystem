import * as DInvocation from "@duplojs-v1/lang/invocation";

interface BookRepositoryPort {
	findTitle(id: string): Promise<string | undefined>;
}

const BookRepositoryPort = DInvocation.createPort<BookRepositoryPort>();

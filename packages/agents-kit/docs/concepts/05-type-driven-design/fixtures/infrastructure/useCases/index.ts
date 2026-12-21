import * as DInvocation from "@duplojs/lang/invocation";
import * as UseCases from "../../business/applications/useCases";
import { bookRepository, clientRepository, emailRepository, waitingListEntryRepository } from "../adapters";

export const useCases = DInvocation.resolveReaders(
	UseCases,
	{
		bookRepository,
		clientRepository,
		emailRepository,
		waitingListEntryRepository,
	},
);

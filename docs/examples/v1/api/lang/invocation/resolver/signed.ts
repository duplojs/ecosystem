import * as DInvocation from "@duplojs-v1/lang/invocation";
import type { Book } from "./book";

type Notify = DInvocation.SignedFunction<
	"notify-book",
	(book: Book.Entity) => void
>;

declare const book: Book.Entity;
declare const notifyCatalog: Notify;

const resolver = DInvocation.createResolver(book)<{ notify: Notify }>();

const result = await resolver.resolve({ notify: notifyCatalog });
//    ^?

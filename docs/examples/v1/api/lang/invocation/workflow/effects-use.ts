import * as DInvocation from "@duplojs-v1/lang/invocation";
import * as DEither from "@duplojs-v1/lang/either";
import type { Book } from "./book";
import { type Notify, publish } from "./effects";

declare const book: Book.Entity;
declare const notify: Notify;

const result = await DInvocation.consumeWorkflow(
	publish(DEither.success(book)),
	{
		"commit/notification": notify,
	},
);
void result;
//    ^?

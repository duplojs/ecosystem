import * as DInvocation from "@duplojs-v1/lang/invocation";
import * as DString from "@duplojs-v1/lang/string";
import type * as DEither from "@duplojs-v1/lang/either";

declare function saveTitle(title: string): Promise<
	| DEither.Success<string>
	| DEither.Left<"storage-unavailable">
>;

const saveBookTitle = DInvocation.flow(
	(title: string) => saveTitle(DString.trim(title)),
	DInvocation.retry({
		times: 3,
		timeout: "100ms",
	}),
	DInvocation.filter((result) => result),
	DString.prepend("Saved: "),
);

const result = await saveBookTitle("  TypeScript  ");
//    ^?

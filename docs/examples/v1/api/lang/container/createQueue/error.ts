import * as DContainer from "@duplojs-v1/lang/container";
import * as DEither from "@duplojs-v1/lang/either";

// one task at a time
const queue = DContainer.createQueue();
const failed = queue.add(() => Promise.reject(new Error("unavailable")));
const next = queue.add(() => "processed");
const result = await failed;
if (DEither.isLeft(result)) {
	// Error("unavailable"), typed unknown
	const cause = DEither.unwrapLeft(result);
}
// "processed"
const nextResult = await next;

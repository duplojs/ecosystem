// @errors: 2345
import * as DInvocation from "@duplojs-v1/lang/invocation";

type Notify = DInvocation.SignedFunction<
	"notify",
	(message: string) => string
>;

const notify = DInvocation.signedFunction<
	"notify",
	(message: string) => string
>(
	"notify",
	(message) => `Sent: ${message}`,
);
const archive = DInvocation.signedFunction<
	"archive",
	(message: string) => string
>(
	"archive",
	(message) => `Archived: ${message}`,
);
function subscribe(action: Notify) {
	return action("Hello");
}
// "Sent: Hello"
const result = subscribe(notify);
// @ts-expect-error Archive is a different action despite its compatible parameters and return.
subscribe(archive);

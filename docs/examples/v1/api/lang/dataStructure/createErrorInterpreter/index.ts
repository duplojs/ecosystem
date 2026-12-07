import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const user = DDataStructure.object({
	email: DDataStructure.string([DDataStructure.email()]),
});
const result = user.check({ email: "invalid" });
const interpret = DDataStructure.createErrorInterpreter(
	DDataStructure.defaultErrorInterpreterDataStructureDictionary,
	DDataStructure.defaultErrorInterpreterCodecDictionary,
);

if (DEither.hasInformation(result, "check-error")) {
	const issues = interpret(DEither.unwrapLeft(result));
	// The email issue has interpretedSubSource: "Expected a valid email address."
	const messages = issues[0]?.interpretedMessage;
}

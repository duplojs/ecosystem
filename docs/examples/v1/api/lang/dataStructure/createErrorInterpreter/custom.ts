import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const dictionary = {
	...DDataStructure.defaultErrorInterpreterDataStructureDictionary,
	"@DuplojsLangDataStructure/email-constraint": (_source, issue) => `Invalid email at ${issue.path}.`,
} satisfies DDataStructure.StructureDictionaryParams;

const interpret = DDataStructure.createErrorInterpreter(
	dictionary,
	DDataStructure.defaultErrorInterpreterCodecDictionary,
);

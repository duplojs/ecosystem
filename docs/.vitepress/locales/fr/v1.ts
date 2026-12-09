import type { ThemeConfig } from "../types";

const apiRoot = "/fr/v1/api/";

export const frV1ApiPackages = [
	{
		id: "lang",
		name: "Lang",
		description: "Les primitives fonctionnelles au cœur de l’écosystème.",
	},
	{
		id: "server",
		name: "Server",
		description: "Les capacités serveur, indépendantes de la plateforme.",
	},
	{
		id: "http",
		name: "HTTP",
		description: "Des applications et des clients HTTP typés et composables.",
	},
	{
		id: "json-web-token",
		name: "JSON Web Token",
		description: "La création et la vérification de jetons JWT.",
	},
	{
		id: "playwright",
		name: "Playwright",
		description: "Des parcours de test structurés autour de vos interfaces.",
	},
	{
		id: "form",
		name: "Form",
		description: "Des formulaires typés construits à partir de champs composables.",
	},
];

export const frV1ThemeConfig = {
	sidebar: {
		"/fr/v1/guide/": [
			{
				text: "Guide",
				collapsed: true,
				items: [
					{
						text: "Introduction",
						link: "/fr/v1/guide/",
					},
					{
						text: "Lire la documentation",
						link: "/fr/v1/guide/lecture",
					},
				],
			},
		],
		[`${apiRoot}lang/`]: [
			{
				text: "Lang",
				link: `${apiRoot}lang/`,
			},
			{
				text: "Modeling",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/modeling/`,
					},
					{
						text: "NewType",
						link: `${apiRoot}lang/modeling/newType`,
					},
					{
						text: "TaggedObject",
						link: `${apiRoot}lang/modeling/taggedObject`,
					},
					{
						text: "Entity",
						link: `${apiRoot}lang/modeling/entity`,
					},
					{
						text: "Flag",
						link: `${apiRoot}lang/modeling/flag`,
					},
					{
						text: "Fact",
						link: `${apiRoot}lang/modeling/fact`,
					},
				],
			},
			{
				text: "Either",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/either/`,
					},
					{
						text: "right",
						link: `${apiRoot}lang/either/right`,
					},
					{
						text: "left",
						link: `${apiRoot}lang/either/left`,
					},
					{
						text: "result",
						link: `${apiRoot}lang/either/result`,
					},
					{
						text: "success",
						link: `${apiRoot}lang/either/success`,
					},
					{
						text: "ok",
						link: `${apiRoot}lang/either/ok`,
					},
					{
						text: "fail",
						link: `${apiRoot}lang/either/fail`,
					},
					{
						text: "error",
						link: `${apiRoot}lang/either/error`,
					},
					{
						text: "some",
						link: `${apiRoot}lang/either/some`,
					},
					{
						text: "none",
						link: `${apiRoot}lang/either/none`,
					},
					{
						text: "toMaybe",
						link: `${apiRoot}lang/either/toMaybe`,
					},
					{
						text: "safeCallback",
						link: `${apiRoot}lang/either/safeCallback`,
					},
					{
						text: "asyncSafeCallback",
						link: `${apiRoot}lang/either/asyncSafeCallback`,
					},
					{
						text: "isRight",
						link: `${apiRoot}lang/either/isRight`,
					},
					{
						text: "isLeft",
						link: `${apiRoot}lang/either/isLeft`,
					},
					{
						text: "hasInformation",
						link: `${apiRoot}lang/either/hasInformation`,
					},
					{
						text: "isSelected",
						link: `${apiRoot}lang/either/isSelected`,
					},
					{
						text: "forwardAssertsSelection",
						link: `${apiRoot}lang/either/forwardAssertsSelection`,
					},
					{
						text: "whenIsRight",
						link: `${apiRoot}lang/either/whenIsRight`,
					},
					{
						text: "whenIsRightOtherwise",
						link: `${apiRoot}lang/either/whenIsRightOtherwise`,
					},
					{
						text: "whenIsLeft",
						link: `${apiRoot}lang/either/whenIsLeft`,
					},
					{
						text: "whenIsLeftOtherwise",
						link: `${apiRoot}lang/either/whenIsLeftOtherwise`,
					},
					{
						text: "whenHasInformation",
						link: `${apiRoot}lang/either/whenHasInformation`,
					},
					{
						text: "whenHasInformationOtherwise",
						link: `${apiRoot}lang/either/whenHasInformationOtherwise`,
					},
					{
						text: "whenIsSelected",
						link: `${apiRoot}lang/either/whenIsSelected`,
					},
					{
						text: "whenIsSelectedOtherwise",
						link: `${apiRoot}lang/either/whenIsSelectedOtherwise`,
					},
					{
						text: "matchInformation",
						link: `${apiRoot}lang/either/matchInformation`,
					},
					{
						text: "matchInformationOtherwise",
						link: `${apiRoot}lang/either/matchInformationOtherwise`,
					},
					{
						text: "matchInformationCombination",
						link: `${apiRoot}lang/either/matchInformationCombination`,
					},
					{
						text: "matchInformationCombinationOtherwise",
						link: `${apiRoot}lang/either/matchInformationCombinationOtherwise`,
					},
					{
						text: "unwrapRight",
						link: `${apiRoot}lang/either/unwrapRight`,
					},
					{
						text: "unwrapLeft",
						link: `${apiRoot}lang/either/unwrapLeft`,
					},
					{
						text: "unwrapByInformation",
						link: `${apiRoot}lang/either/unwrapByInformation`,
					},
					{
						text: "unwrapSelection",
						link: `${apiRoot}lang/either/unwrapSelection`,
					},
					{
						text: "unwrapOr",
						link: `${apiRoot}lang/either/unwrapOr`,
					},
					{
						text: "unwrapOtherwise",
						link: `${apiRoot}lang/either/unwrapOtherwise`,
					},
					{
						text: "unwrapRightOrThrow",
						link: `${apiRoot}lang/either/unwrapRightOrThrow`,
					},
					{
						text: "unwrapLeftOrThrow",
						link: `${apiRoot}lang/either/unwrapLeftOrThrow`,
					},
					{
						text: "unwrapByInformationOrThrow",
						link: `${apiRoot}lang/either/unwrapByInformationOrThrow`,
					},
					{
						text: "unwrapSelectionOrThrow",
						link: `${apiRoot}lang/either/unwrapSelectionOrThrow`,
					},
					{
						text: "rightPipe",
						link: `${apiRoot}lang/either/rightPipe`,
					},
					{
						text: "rightAsyncPipe",
						link: `${apiRoot}lang/either/rightAsyncPipe`,
					},
					{
						text: "group",
						link: `${apiRoot}lang/either/group`,
					},
					{
						text: "asyncGroup",
						link: `${apiRoot}lang/either/asyncGroup`,
					},
					{
						text: "keepAsRightByInformation",
						link: `${apiRoot}lang/either/keepAsRightByInformation`,
					},
					{
						text: "keepAsRightSelection",
						link: `${apiRoot}lang/either/keepAsRightSelection`,
					},
					{
						text: "rewriteInformation",
						link: `${apiRoot}lang/either/rewriteInformation`,
					},
					{
						text: "extractErrorInLeft",
						link: `${apiRoot}lang/either/extractErrorInLeft`,
					},
					{
						text: "expect",
						link: `${apiRoot}lang/either/expect`,
					},
				],
			},
			{
				text: "Invocation",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/invocation/`,
					},
					{
						text: "Port",
						link: `${apiRoot}lang/invocation/port`,
					},
					{
						text: "Reader",
						link: `${apiRoot}lang/invocation/reader`,
					},
					{
						text: "Evidence",
						link: `${apiRoot}lang/invocation/evidence`,
					},
					{
						text: "SignedFunction",
						link: `${apiRoot}lang/invocation/signedFunction`,
					},
					{
						text: "withAdditionalResult",
						link: `${apiRoot}lang/invocation/withAdditionalResult`,
					},
					{
						text: "Flow",
						link: `${apiRoot}lang/invocation/flow`,
					},
					{
						text: "Workflow",
						link: `${apiRoot}lang/invocation/workflow`,
					},
					{
						text: "Step",
						link: `${apiRoot}lang/invocation/step`,
					},
					{
						text: "Resolver",
						link: `${apiRoot}lang/invocation/resolver`,
					},
				],
			},
			{
				text: "Common",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/common/`,
					},
					{
						text: "pipe",
						link: `${apiRoot}lang/common/pipe`,
					},
					{
						text: "asyncPipe",
						link: `${apiRoot}lang/common/asyncPipe`,
					},
					{
						text: "innerPipe",
						link: `${apiRoot}lang/common/innerPipe`,
					},
					{
						text: "asyncInnerPipe",
						link: `${apiRoot}lang/common/asyncInnerPipe`,
					},
					{
						text: "preparePipe",
						link: `${apiRoot}lang/common/preparePipe`,
					},
					{
						text: "prepareAsyncPipe",
						link: `${apiRoot}lang/common/prepareAsyncPipe`,
					},
					{
						text: "pipeCall",
						link: `${apiRoot}lang/common/pipeCall`,
					},
					{
						text: "forward",
						link: `${apiRoot}lang/common/forward`,
					},
					{
						text: "justReturn",
						link: `${apiRoot}lang/common/justReturn`,
					},
					{
						text: "justExec",
						link: `${apiRoot}lang/common/justExec`,
					},
					{
						text: "tap",
						link: `${apiRoot}lang/common/tap`,
					},
					{
						text: "print",
						link: `${apiRoot}lang/common/print`,
					},
					{
						text: "forwardLog",
						link: `${apiRoot}lang/common/forwardLog`,
					},
					{
						text: "equal",
						link: `${apiRoot}lang/common/equal`,
					},
					{
						text: "isType",
						link: `${apiRoot}lang/common/isType`,
					},
					{
						text: "instanceOf",
						link: `${apiRoot}lang/common/instanceOf`,
					},
					{
						text: "truthy",
						link: `${apiRoot}lang/common/truthy`,
					},
					{
						text: "falsy",
						link: `${apiRoot}lang/common/falsy`,
					},
					{
						text: "and",
						link: `${apiRoot}lang/common/and`,
					},
					{
						text: "or",
						link: `${apiRoot}lang/common/or`,
					},
					{
						text: "toCurriedPredicate",
						link: `${apiRoot}lang/common/toCurriedPredicate`,
					},
					{
						text: "asserts",
						link: `${apiRoot}lang/common/asserts`,
					},
					{
						text: "forwardAsserts",
						link: `${apiRoot}lang/common/forwardAsserts`,
					},
					{
						text: "when",
						link: `${apiRoot}lang/common/when`,
					},
					{
						text: "whenNot",
						link: `${apiRoot}lang/common/whenNot`,
					},
					{
						text: "whenElse",
						link: `${apiRoot}lang/common/whenElse`,
					},
					{
						text: "loop",
						link: `${apiRoot}lang/common/loop`,
					},
					{
						text: "loopAccumulator",
						link: `${apiRoot}lang/common/loopAccumulator`,
					},
					{
						text: "asyncLoop",
						link: `${apiRoot}lang/common/asyncLoop`,
					},
					{
						text: "asyncLoopAccumulator",
						link: `${apiRoot}lang/common/asyncLoopAccumulator`,
					},
					{
						text: "loopAccumulatorFrom",
						link: `${apiRoot}lang/common/loopAccumulatorFrom`,
					},
					{
						text: "callThen",
						link: `${apiRoot}lang/common/callThen`,
					},
					{
						text: "promiseAll",
						link: `${apiRoot}lang/common/promiseAll`,
					},
					{
						text: "promiseObject",
						link: `${apiRoot}lang/common/promiseObject`,
					},
					{
						text: "createExternalPromise",
						link: `${apiRoot}lang/common/createExternalPromise`,
					},
					{
						text: "timeout",
						link: `${apiRoot}lang/common/timeout`,
					},
					{
						text: "useAsyncRetry",
						link: `${apiRoot}lang/common/useAsyncRetry`,
					},
					{
						text: "createAsyncRetry",
						link: `${apiRoot}lang/common/createAsyncRetry`,
					},
					{
						text: "memo",
						link: `${apiRoot}lang/common/memo`,
					},
					{
						text: "memoObject",
						link: `${apiRoot}lang/common/memoObject`,
					},
					{
						text: "memoPromise",
						link: `${apiRoot}lang/common/memoPromise`,
					},
					{
						text: "cast",
						link: `${apiRoot}lang/common/cast`,
					},
					{
						text: "infer",
						link: `${apiRoot}lang/common/infer`,
					},
					{
						text: "createConstraintFactory",
						link: `${apiRoot}lang/common/createConstraintFactory`,
					},
					{
						text: "removeConstraint",
						link: `${apiRoot}lang/common/removeConstraint`,
					},
					{
						text: "shameOnYou",
						link: `${apiRoot}lang/common/shameOnYou`,
					},
					{
						text: "simpleClone",
						link: `${apiRoot}lang/common/simpleClone`,
					},
					{
						text: "clone",
						link: `${apiRoot}lang/common/clone`,
					},
					{
						text: "transformer",
						link: `${apiRoot}lang/common/transformer`,
					},
					{
						text: "createTransformer",
						link: `${apiRoot}lang/common/createTransformer`,
					},
					{
						text: "toNative",
						link: `${apiRoot}lang/common/toNative`,
					},
					{
						text: "toJSON",
						link: `${apiRoot}lang/common/toJSON`,
					},
					{
						text: "createEnum",
						link: `${apiRoot}lang/common/createEnum`,
					},
					{
						text: "createBuilder",
						link: `${apiRoot}lang/common/createBuilder`,
					},
					{
						text: "createFormData",
						link: `${apiRoot}lang/common/createFormData`,
					},
					{
						text: "detachObjectMethod",
						link: `${apiRoot}lang/common/detachObjectMethod`,
					},
					{
						text: "createInterpolation",
						link: `${apiRoot}lang/common/createInterpolation`,
					},
					{
						text: "escapeRegExp",
						link: `${apiRoot}lang/common/escapeRegExp`,
					},
					{
						text: "toRegExp",
						link: `${apiRoot}lang/common/toRegExp`,
					},
					{
						text: "stringToBytes",
						link: `${apiRoot}lang/common/stringToBytes`,
					},
					{
						text: "stringToMillisecond",
						link: `${apiRoot}lang/common/stringToMillisecond`,
					},
				],
			},
			{
				text: "DataStructure",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/dataStructure/`,
					},
					{
						text: "string",
						link: `${apiRoot}lang/dataStructure/string`,
					},
					{
						text: "number",
						link: `${apiRoot}lang/dataStructure/number`,
					},
					{
						text: "bigint",
						link: `${apiRoot}lang/dataStructure/bigint`,
					},
					{
						text: "boolean",
						link: `${apiRoot}lang/dataStructure/boolean`,
					},
					{
						text: "date",
						link: `${apiRoot}lang/dataStructure/date`,
					},
					{
						text: "time",
						link: `${apiRoot}lang/dataStructure/time`,
					},
					{
						text: "null",
						link: `${apiRoot}lang/dataStructure/null`,
					},
					{
						text: "undefined",
						link: `${apiRoot}lang/dataStructure/undefined`,
					},
					{
						text: "literal",
						link: `${apiRoot}lang/dataStructure/literal`,
					},
					{
						text: "object",
						link: `${apiRoot}lang/dataStructure/object`,
					},
					{
						text: "array",
						link: `${apiRoot}lang/dataStructure/array`,
					},
					{
						text: "record",
						link: `${apiRoot}lang/dataStructure/record`,
					},
					{
						text: "union",
						link: `${apiRoot}lang/dataStructure/union`,
					},
					{
						text: "optional",
						link: `${apiRoot}lang/dataStructure/optional`,
					},
					{
						text: "nullable",
						link: `${apiRoot}lang/dataStructure/nullable`,
					},
					{
						text: "lazy",
						link: `${apiRoot}lang/dataStructure/lazy`,
					},
					{
						text: "unwrapLazy",
						link: `${apiRoot}lang/dataStructure/unwrapLazy`,
					},
					{
						text: "extend",
						link: `${apiRoot}lang/dataStructure/extend`,
					},
					{
						text: "partial",
						link: `${apiRoot}lang/dataStructure/partial`,
					},
					{
						text: "required",
						link: `${apiRoot}lang/dataStructure/required`,
					},
					{
						text: "greaterThan",
						link: `${apiRoot}lang/dataStructure/greaterThan`,
					},
					{
						text: "greaterThanOrEqual",
						link: `${apiRoot}lang/dataStructure/greaterThanOrEqual`,
					},
					{
						text: "lessThan",
						link: `${apiRoot}lang/dataStructure/lessThan`,
					},
					{
						text: "lessThanOrEqual",
						link: `${apiRoot}lang/dataStructure/lessThanOrEqual`,
					},
					{
						text: "betweenThan",
						link: `${apiRoot}lang/dataStructure/betweenThan`,
					},
					{
						text: "betweenThanOrEqual",
						link: `${apiRoot}lang/dataStructure/betweenThanOrEqual`,
					},
					{
						text: "positive",
						link: `${apiRoot}lang/dataStructure/positive`,
					},
					{
						text: "strictPositive",
						link: `${apiRoot}lang/dataStructure/strictPositive`,
					},
					{
						text: "negative",
						link: `${apiRoot}lang/dataStructure/negative`,
					},
					{
						text: "strictNegative",
						link: `${apiRoot}lang/dataStructure/strictNegative`,
					},
					{
						text: "notZero",
						link: `${apiRoot}lang/dataStructure/notZero`,
					},
					{
						text: "integer",
						link: `${apiRoot}lang/dataStructure/integer`,
					},
					{
						text: "safe",
						link: `${apiRoot}lang/dataStructure/safe`,
					},
					{
						text: "even",
						link: `${apiRoot}lang/dataStructure/even`,
					},
					{
						text: "odd",
						link: `${apiRoot}lang/dataStructure/odd`,
					},
					{
						text: "multipleOf",
						link: `${apiRoot}lang/dataStructure/multipleOf`,
					},
					{
						text: "notEmpty",
						link: `${apiRoot}lang/dataStructure/notEmpty`,
					},
					{
						text: "minCharacters",
						link: `${apiRoot}lang/dataStructure/minCharacters`,
					},
					{
						text: "maxCharacters",
						link: `${apiRoot}lang/dataStructure/maxCharacters`,
					},
					{
						text: "stringLengthEqual",
						link: `${apiRoot}lang/dataStructure/stringLengthEqual`,
					},
					{
						text: "allowedCharacters",
						link: `${apiRoot}lang/dataStructure/allowedCharacters`,
					},
					{
						text: "trimmed",
						link: `${apiRoot}lang/dataStructure/trimmed`,
					},
					{
						text: "startsWith",
						link: `${apiRoot}lang/dataStructure/startsWith`,
					},
					{
						text: "endsWith",
						link: `${apiRoot}lang/dataStructure/endsWith`,
					},
					{
						text: "include",
						link: `${apiRoot}lang/dataStructure/include`,
					},
					{
						text: "regex",
						link: `${apiRoot}lang/dataStructure/regex`,
					},
					{
						text: "numberInString",
						link: `${apiRoot}lang/dataStructure/numberInString`,
					},
					{
						text: "email",
						link: `${apiRoot}lang/dataStructure/email`,
					},
					{
						text: "url",
						link: `${apiRoot}lang/dataStructure/url`,
					},
					{
						text: "uuid",
						link: `${apiRoot}lang/dataStructure/uuid`,
					},
					{
						text: "path",
						link: `${apiRoot}lang/dataStructure/path`,
					},
					{
						text: "absolutePath",
						link: `${apiRoot}lang/dataStructure/absolutePath`,
					},
					{
						text: "segmentPath",
						link: `${apiRoot}lang/dataStructure/segmentPath`,
					},
					{
						text: "minElements",
						link: `${apiRoot}lang/dataStructure/minElements`,
					},
					{
						text: "maxElements",
						link: `${apiRoot}lang/dataStructure/maxElements`,
					},
					{
						text: "arrayLengthEqual",
						link: `${apiRoot}lang/dataStructure/arrayLengthEqual`,
					},
					{
						text: "refine",
						link: `${apiRoot}lang/dataStructure/refine`,
					},
					{
						text: "createCodec",
						link: `${apiRoot}lang/dataStructure/createCodec`,
					},
					{
						text: "createCodecs",
						link: `${apiRoot}lang/dataStructure/createCodecs`,
					},
					{
						text: "isOptional",
						link: `${apiRoot}lang/dataStructure/isOptional`,
					},
					{
						text: "isNullable",
						link: `${apiRoot}lang/dataStructure/isNullable`,
					},
					{
						text: "isUndefinedStructure",
						link: `${apiRoot}lang/dataStructure/isUndefinedStructure`,
					},
					{
						text: "isNullStructure",
						link: `${apiRoot}lang/dataStructure/isNullStructure`,
					},
					{
						text: "fundamentalTypeIdentifier",
						link: `${apiRoot}lang/dataStructure/fundamentalTypeIdentifier`,
					},
					{
						text: "typeIdentifier",
						link: `${apiRoot}lang/dataStructure/typeIdentifier`,
					},
					{
						text: "structureIdentifier",
						link: `${apiRoot}lang/dataStructure/structureIdentifier`,
					},
					{
						text: "constraintIdentifier",
						link: `${apiRoot}lang/dataStructure/constraintIdentifier`,
					},
					{
						text: "typeStructureIdentifier",
						link: `${apiRoot}lang/dataStructure/typeStructureIdentifier`,
					},
					{
						text: "createErrorInterpreter",
						link: `${apiRoot}lang/dataStructure/createErrorInterpreter`,
					},
				],
			},
			{
				text: "String",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/string/`,
					},
					{
						text: "at",
						link: `${apiRoot}lang/string/at`,
					},
					{
						text: "charAt",
						link: `${apiRoot}lang/string/charAt`,
					},
					{
						text: "first",
						link: `${apiRoot}lang/string/first`,
					},
					{
						text: "last",
						link: `${apiRoot}lang/string/last`,
					},
					{
						text: "length",
						link: `${apiRoot}lang/string/length`,
					},
					{
						text: "includes",
						link: `${apiRoot}lang/string/includes`,
					},
					{
						text: "startsWith",
						link: `${apiRoot}lang/string/startsWith`,
					},
					{
						text: "endsWith",
						link: `${apiRoot}lang/string/endsWith`,
					},
					{
						text: "indexOf",
						link: `${apiRoot}lang/string/indexOf`,
					},
					{
						text: "lastIndexOf",
						link: `${apiRoot}lang/string/lastIndexOf`,
					},
					{
						text: "search",
						link: `${apiRoot}lang/string/search`,
					},
					{
						text: "test",
						link: `${apiRoot}lang/string/test`,
					},
					{
						text: "extract",
						link: `${apiRoot}lang/string/extract`,
					},
					{
						text: "extractAll",
						link: `${apiRoot}lang/string/extractAll`,
					},
					{
						text: "isNotEmpty",
						link: `${apiRoot}lang/string/isNotEmpty`,
					},
					{
						text: "lengthEqual",
						link: `${apiRoot}lang/string/lengthEqual`,
					},
					{
						text: "minCharacters",
						link: `${apiRoot}lang/string/minCharacters`,
					},
					{
						text: "maxCharacters",
						link: `${apiRoot}lang/string/maxCharacters`,
					},
					{
						text: "isComposedOf",
						link: `${apiRoot}lang/string/isComposedOf`,
					},
					{
						text: "isTrimmed",
						link: `${apiRoot}lang/string/isTrimmed`,
					},
					{
						text: "isIn",
						link: `${apiRoot}lang/string/isIn`,
					},
					{
						text: "isKeyof",
						link: `${apiRoot}lang/string/isKeyof`,
					},
					{
						text: "isNumber",
						link: `${apiRoot}lang/string/isNumber`,
					},
					{
						text: "isEmail",
						link: `${apiRoot}lang/string/isEmail`,
					},
					{
						text: "isUrl",
						link: `${apiRoot}lang/string/isUrl`,
					},
					{
						text: "isUuid",
						link: `${apiRoot}lang/string/isUuid`,
					},
					{
						text: "slice",
						link: `${apiRoot}lang/string/slice`,
					},
					{
						text: "substring",
						link: `${apiRoot}lang/string/substring`,
					},
					{
						text: "split",
						link: `${apiRoot}lang/string/split`,
					},
					{
						text: "shift",
						link: `${apiRoot}lang/string/shift`,
					},
					{
						text: "pop",
						link: `${apiRoot}lang/string/pop`,
					},
					{
						text: "concat",
						link: `${apiRoot}lang/string/concat`,
					},
					{
						text: "prepend",
						link: `${apiRoot}lang/string/prepend`,
					},
					{
						text: "join",
						link: `${apiRoot}lang/string/join`,
					},
					{
						text: "repeat",
						link: `${apiRoot}lang/string/repeat`,
					},
					{
						text: "padStart",
						link: `${apiRoot}lang/string/padStart`,
					},
					{
						text: "padEnd",
						link: `${apiRoot}lang/string/padEnd`,
					},
					{
						text: "replace",
						link: `${apiRoot}lang/string/replace`,
					},
					{
						text: "replaceAll",
						link: `${apiRoot}lang/string/replaceAll`,
					},
					{
						text: "trim",
						link: `${apiRoot}lang/string/trim`,
					},
					{
						text: "trimStart",
						link: `${apiRoot}lang/string/trimStart`,
					},
					{
						text: "trimEnd",
						link: `${apiRoot}lang/string/trimEnd`,
					},
					{
						text: "normalize",
						link: `${apiRoot}lang/string/normalize`,
					},
					{
						text: "toLowerCase",
						link: `${apiRoot}lang/string/toLowerCase`,
					},
					{
						text: "toUpperCase",
						link: `${apiRoot}lang/string/toUpperCase`,
					},
					{
						text: "capitalize",
						link: `${apiRoot}lang/string/capitalize`,
					},
					{
						text: "uncapitalize",
						link: `${apiRoot}lang/string/uncapitalize`,
					},
					{
						text: "to",
						link: `${apiRoot}lang/string/to`,
					},
					{
						text: "stringify",
						link: `${apiRoot}lang/string/stringify`,
					},
					{
						text: "sort",
						link: `${apiRoot}lang/string/sort`,
					},
					{
						text: "sortCompare",
						link: `${apiRoot}lang/string/sortCompare`,
					},
				],
			},
			{
				text: "Array",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/array/`,
					},
					{
						text: "filter",
						link: `${apiRoot}lang/array/filter`,
					},
					{
						text: "select",
						link: `${apiRoot}lang/array/select`,
					},
					{
						text: "map",
						link: `${apiRoot}lang/array/map`,
					},
					{
						text: "flatMap",
						link: `${apiRoot}lang/array/flatMap`,
					},
					{
						text: "flat",
						link: `${apiRoot}lang/array/flat`,
					},
					{
						text: "slice",
						link: `${apiRoot}lang/array/slice`,
					},
					{
						text: "chunk",
						link: `${apiRoot}lang/array/chunk`,
					},
					{
						text: "find",
						link: `${apiRoot}lang/array/find`,
					},
					{
						text: "findLast",
						link: `${apiRoot}lang/array/findLast`,
					},
					{
						text: "findIndex",
						link: `${apiRoot}lang/array/findIndex`,
					},
					{
						text: "findLastIndex",
						link: `${apiRoot}lang/array/findLastIndex`,
					},
					{
						text: "indexOf",
						link: `${apiRoot}lang/array/indexOf`,
					},
					{
						text: "lastIndexOf",
						link: `${apiRoot}lang/array/lastIndexOf`,
					},
					{
						text: "findDuplicates",
						link: `${apiRoot}lang/array/findDuplicates`,
					},
					{
						text: "at",
						link: `${apiRoot}lang/array/at`,
					},
					{
						text: "first",
						link: `${apiRoot}lang/array/first`,
					},
					{
						text: "last",
						link: `${apiRoot}lang/array/last`,
					},
					{
						text: "length",
						link: `${apiRoot}lang/array/length`,
					},
					{
						text: "is",
						link: `${apiRoot}lang/array/is`,
					},
					{
						text: "isLastIndex",
						link: `${apiRoot}lang/array/isLastIndex`,
					},
					{
						text: "includes",
						link: `${apiRoot}lang/array/includes`,
					},
					{
						text: "notIncludes",
						link: `${apiRoot}lang/array/notIncludes`,
					},
					{
						text: "every",
						link: `${apiRoot}lang/array/every`,
					},
					{
						text: "some",
						link: `${apiRoot}lang/array/some`,
					},
					{
						text: "minElements",
						link: `${apiRoot}lang/array/minElements`,
					},
					{
						text: "maxElements",
						link: `${apiRoot}lang/array/maxElements`,
					},
					{
						text: "lengthEqual",
						link: `${apiRoot}lang/array/lengthEqual`,
					},
					{
						text: "concat",
						link: `${apiRoot}lang/array/concat`,
					},
					{
						text: "prepend",
						link: `${apiRoot}lang/array/prepend`,
					},
					{
						text: "push",
						link: `${apiRoot}lang/array/push`,
					},
					{
						text: "insert",
						link: `${apiRoot}lang/array/insert`,
					},
					{
						text: "unshift",
						link: `${apiRoot}lang/array/unshift`,
					},
					{
						text: "pop",
						link: `${apiRoot}lang/array/pop`,
					},
					{
						text: "shift",
						link: `${apiRoot}lang/array/shift`,
					},
					{
						text: "set",
						link: `${apiRoot}lang/array/set`,
					},
					{
						text: "fill",
						link: `${apiRoot}lang/array/fill`,
					},
					{
						text: "fillAll",
						link: `${apiRoot}lang/array/fillAll`,
					},
					{
						text: "copyWithin",
						link: `${apiRoot}lang/array/copyWithin`,
					},
					{
						text: "spliceInsert",
						link: `${apiRoot}lang/array/spliceInsert`,
					},
					{
						text: "spliceDelete",
						link: `${apiRoot}lang/array/spliceDelete`,
					},
					{
						text: "spliceReplace",
						link: `${apiRoot}lang/array/spliceReplace`,
					},
					{
						text: "findAndReplace",
						link: `${apiRoot}lang/array/findAndReplace`,
					},
					{
						text: "findAndSpliceInsert",
						link: `${apiRoot}lang/array/findAndSpliceInsert`,
					},
					{
						text: "findAndSpliceDelete",
						link: `${apiRoot}lang/array/findAndSpliceDelete`,
					},
					{
						text: "findAndSpliceReplace",
						link: `${apiRoot}lang/array/findAndSpliceReplace`,
					},
					{
						text: "group",
						link: `${apiRoot}lang/array/group`,
					},
					{
						text: "reduce",
						link: `${apiRoot}lang/array/reduce`,
					},
					{
						text: "reduceRight",
						link: `${apiRoot}lang/array/reduceRight`,
					},
					{
						text: "reverse",
						link: `${apiRoot}lang/array/reverse`,
					},
					{
						text: "sort",
						link: `${apiRoot}lang/array/sort`,
					},
					{
						text: "from",
						link: `${apiRoot}lang/array/from`,
					},
					{
						text: "coalescing",
						link: `${apiRoot}lang/array/coalescing`,
					},
				],
			},
			{
				text: "Chrono",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/chrono/`,
					},
					{
						text: "createDate",
						link: `${apiRoot}lang/chrono/createDate`,
					},
					{
						text: "createDateOrThrow",
						link: `${apiRoot}lang/chrono/createDateOrThrow`,
					},
					{
						text: "createTime",
						link: `${apiRoot}lang/chrono/createTime`,
					},
					{
						text: "createTimeOrThrow",
						link: `${apiRoot}lang/chrono/createTimeOrThrow`,
					},
					{
						text: "now",
						link: `${apiRoot}lang/chrono/now`,
					},
					{
						text: "today",
						link: `${apiRoot}lang/chrono/today`,
					},
					{
						text: "tomorrow",
						link: `${apiRoot}lang/chrono/tomorrow`,
					},
					{
						text: "yesterday",
						link: `${apiRoot}lang/chrono/yesterday`,
					},
					{
						text: "isDate",
						link: `${apiRoot}lang/chrono/isDate`,
					},
					{
						text: "isTime",
						link: `${apiRoot}lang/chrono/isTime`,
					},
					{
						text: "serialize",
						link: `${apiRoot}lang/chrono/serialize`,
					},
					{
						text: "isSerializedTheDate",
						link: `${apiRoot}lang/chrono/isSerializedTheDate`,
					},
					{
						text: "isSerializedTheTime",
						link: `${apiRoot}lang/chrono/isSerializedTheTime`,
					},
					{
						text: "toTimestamp",
						link: `${apiRoot}lang/chrono/toTimestamp`,
					},
					{
						text: "toTimeValue",
						link: `${apiRoot}lang/chrono/toTimeValue`,
					},
					{
						text: "toNative",
						link: `${apiRoot}lang/chrono/toNative`,
					},
					{
						text: "toDateISOString",
						link: `${apiRoot}lang/chrono/toDateISOString`,
					},
					{
						text: "computeTime",
						link: `${apiRoot}lang/chrono/computeTime`,
					},
					{
						text: "formatDate",
						link: `${apiRoot}lang/chrono/formatDate`,
					},
					{
						text: "formatTime",
						link: `${apiRoot}lang/chrono/formatTime`,
					},
					{
						text: "getTimezoneOffset",
						link: `${apiRoot}lang/chrono/getTimezoneOffset`,
					},
					{
						text: "applyTimezone",
						link: `${apiRoot}lang/chrono/applyTimezone`,
					},
					{
						text: "getYear",
						link: `${apiRoot}lang/chrono/getYear`,
					},
					{
						text: "getMonth",
						link: `${apiRoot}lang/chrono/getMonth`,
					},
					{
						text: "getDayOfMonth",
						link: `${apiRoot}lang/chrono/getDayOfMonth`,
					},
					{
						text: "getDayOfWeek",
						link: `${apiRoot}lang/chrono/getDayOfWeek`,
					},
					{
						text: "getDayOfYear",
						link: `${apiRoot}lang/chrono/getDayOfYear`,
					},
					{
						text: "getWeekOfYear",
						link: `${apiRoot}lang/chrono/getWeekOfYear`,
					},
					{
						text: "getHour",
						link: `${apiRoot}lang/chrono/getHour`,
					},
					{
						text: "getMinute",
						link: `${apiRoot}lang/chrono/getMinute`,
					},
					{
						text: "getSecond",
						link: `${apiRoot}lang/chrono/getSecond`,
					},
					{
						text: "getMilliseconds",
						link: `${apiRoot}lang/chrono/getMilliseconds`,
					},
					{
						text: "getFirstDayOfWeek",
						link: `${apiRoot}lang/chrono/getFirstDayOfWeek`,
					},
					{
						text: "getLastDayOfWeek",
						link: `${apiRoot}lang/chrono/getLastDayOfWeek`,
					},
					{
						text: "getFirstDayOfMonth",
						link: `${apiRoot}lang/chrono/getFirstDayOfMonth`,
					},
					{
						text: "getLastDayOfMonth",
						link: `${apiRoot}lang/chrono/getLastDayOfMonth`,
					},
					{
						text: "round",
						link: `${apiRoot}lang/chrono/round`,
					},
					{
						text: "addTime",
						link: `${apiRoot}lang/chrono/addTime`,
					},
					{
						text: "subtractTime",
						link: `${apiRoot}lang/chrono/subtractTime`,
					},
					{
						text: "getDifference",
						link: `${apiRoot}lang/chrono/getDifference`,
					},
					{
						text: "addYears",
						link: `${apiRoot}lang/chrono/addYears`,
					},
					{
						text: "subtractYears",
						link: `${apiRoot}lang/chrono/subtractYears`,
					},
					{
						text: "addMonths",
						link: `${apiRoot}lang/chrono/addMonths`,
					},
					{
						text: "subtractMonths",
						link: `${apiRoot}lang/chrono/subtractMonths`,
					},
					{
						text: "addWeeks",
						link: `${apiRoot}lang/chrono/addWeeks`,
					},
					{
						text: "subtractWeeks",
						link: `${apiRoot}lang/chrono/subtractWeeks`,
					},
					{
						text: "addDays",
						link: `${apiRoot}lang/chrono/addDays`,
					},
					{
						text: "subtractDays",
						link: `${apiRoot}lang/chrono/subtractDays`,
					},
					{
						text: "addHours",
						link: `${apiRoot}lang/chrono/addHours`,
					},
					{
						text: "subtractHours",
						link: `${apiRoot}lang/chrono/subtractHours`,
					},
					{
						text: "addMinutes",
						link: `${apiRoot}lang/chrono/addMinutes`,
					},
					{
						text: "subtractMinutes",
						link: `${apiRoot}lang/chrono/subtractMinutes`,
					},
					{
						text: "addSeconds",
						link: `${apiRoot}lang/chrono/addSeconds`,
					},
					{
						text: "subtractSeconds",
						link: `${apiRoot}lang/chrono/subtractSeconds`,
					},
					{
						text: "addMilliseconds",
						link: `${apiRoot}lang/chrono/addMilliseconds`,
					},
					{
						text: "subtractMilliseconds",
						link: `${apiRoot}lang/chrono/subtractMilliseconds`,
					},
					{
						text: "equalDate",
						link: `${apiRoot}lang/chrono/equalDate`,
					},
					{
						text: "greaterThanDate",
						link: `${apiRoot}lang/chrono/greaterThanDate`,
					},
					{
						text: "greaterThanOrEqualDate",
						link: `${apiRoot}lang/chrono/greaterThanOrEqualDate`,
					},
					{
						text: "lessThanDate",
						link: `${apiRoot}lang/chrono/lessThanDate`,
					},
					{
						text: "lessThanOrEqualDate",
						link: `${apiRoot}lang/chrono/lessThanOrEqualDate`,
					},
					{
						text: "betweenThanDate",
						link: `${apiRoot}lang/chrono/betweenThanDate`,
					},
					{
						text: "betweenThanOrEqualDate",
						link: `${apiRoot}lang/chrono/betweenThanOrEqualDate`,
					},
					{
						text: "equalTime",
						link: `${apiRoot}lang/chrono/equalTime`,
					},
					{
						text: "greaterThanTime",
						link: `${apiRoot}lang/chrono/greaterThanTime`,
					},
					{
						text: "greaterThanOrEqualTime",
						link: `${apiRoot}lang/chrono/greaterThanOrEqualTime`,
					},
					{
						text: "lessThanTime",
						link: `${apiRoot}lang/chrono/lessThanTime`,
					},
					{
						text: "lessThanOrEqualTime",
						link: `${apiRoot}lang/chrono/lessThanOrEqualTime`,
					},
					{
						text: "betweenThanTime",
						link: `${apiRoot}lang/chrono/betweenThanTime`,
					},
					{
						text: "betweenThanOrEqualTime",
						link: `${apiRoot}lang/chrono/betweenThanOrEqualTime`,
					},
					{
						text: "eachDate",
						link: `${apiRoot}lang/chrono/eachDate`,
					},
					{
						text: "closestTo",
						link: `${apiRoot}lang/chrono/closestTo`,
					},
					{
						text: "minDate",
						link: `${apiRoot}lang/chrono/minDate`,
					},
					{
						text: "maxDate",
						link: `${apiRoot}lang/chrono/maxDate`,
					},
					{
						text: "sortDates",
						link: `${apiRoot}lang/chrono/sortDates`,
					},
					{
						text: "minTime",
						link: `${apiRoot}lang/chrono/minTime`,
					},
					{
						text: "maxTime",
						link: `${apiRoot}lang/chrono/maxTime`,
					},
					{
						text: "sortTimes",
						link: `${apiRoot}lang/chrono/sortTimes`,
					},
				],
			},
			{
				text: "Number",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/number/`,
					},
					{
						text: "greaterThan",
						link: `${apiRoot}lang/number/greaterThan`,
					},
					{
						text: "greaterThanOrEqual",
						link: `${apiRoot}lang/number/greaterThanOrEqual`,
					},
					{
						text: "lessThan",
						link: `${apiRoot}lang/number/lessThan`,
					},
					{
						text: "lessThanOrEqual",
						link: `${apiRoot}lang/number/lessThanOrEqual`,
					},
					{
						text: "betweenThan",
						link: `${apiRoot}lang/number/betweenThan`,
					},
					{
						text: "betweenThanOrEqual",
						link: `${apiRoot}lang/number/betweenThanOrEqual`,
					},
					{
						text: "isPositive",
						link: `${apiRoot}lang/number/isPositive`,
					},
					{
						text: "isStrictPositive",
						link: `${apiRoot}lang/number/isStrictPositive`,
					},
					{
						text: "isNegative",
						link: `${apiRoot}lang/number/isNegative`,
					},
					{
						text: "isStrictNegative",
						link: `${apiRoot}lang/number/isStrictNegative`,
					},
					{
						text: "isNotZero",
						link: `${apiRoot}lang/number/isNotZero`,
					},
					{
						text: "isInteger",
						link: `${apiRoot}lang/number/isInteger`,
					},
					{
						text: "isEven",
						link: `${apiRoot}lang/number/isEven`,
					},
					{
						text: "isOdd",
						link: `${apiRoot}lang/number/isOdd`,
					},
					{
						text: "isMultipleOf",
						link: `${apiRoot}lang/number/isMultipleOf`,
					},
					{
						text: "isSafe",
						link: `${apiRoot}lang/number/isSafe`,
					},
					{
						text: "sum",
						link: `${apiRoot}lang/number/sum`,
					},
					{
						text: "min",
						link: `${apiRoot}lang/number/min`,
					},
					{
						text: "minOf",
						link: `${apiRoot}lang/number/minOf`,
					},
					{
						text: "max",
						link: `${apiRoot}lang/number/max`,
					},
					{
						text: "maxOf",
						link: `${apiRoot}lang/number/maxOf`,
					},
					{
						text: "sort",
						link: `${apiRoot}lang/number/sort`,
					},
				],
			},
			{
				text: "Object",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/object/`,
					},
					{
						text: "getProperty",
						link: `${apiRoot}lang/object/getProperty`,
					},
					{
						text: "getDeepProperty",
						link: `${apiRoot}lang/object/getDeepProperty`,
					},
					{
						text: "keys",
						link: `${apiRoot}lang/object/keys`,
					},
					{
						text: "values",
						link: `${apiRoot}lang/object/values`,
					},
					{
						text: "countKeys",
						link: `${apiRoot}lang/object/countKeys`,
					},
					{
						text: "hasKeys",
						link: `${apiRoot}lang/object/hasKeys`,
					},
					{
						text: "discriminate",
						link: `${apiRoot}lang/object/discriminate`,
					},
					{
						text: "isSimple",
						link: `${apiRoot}lang/object/isSimple`,
					},
					{
						text: "pick",
						link: `${apiRoot}lang/object/pick`,
					},
					{
						text: "omit",
						link: `${apiRoot}lang/object/omit`,
					},
					{
						text: "transformProperty",
						link: `${apiRoot}lang/object/transformProperty`,
					},
					{
						text: "transformProperties",
						link: `${apiRoot}lang/object/transformProperties`,
					},
					{
						text: "assign",
						link: `${apiRoot}lang/object/assign`,
					},
					{
						text: "override",
						link: `${apiRoot}lang/object/override`,
					},
					{
						text: "deepOverride",
						link: `${apiRoot}lang/object/deepOverride`,
					},
					{
						text: "to",
						link: `${apiRoot}lang/object/to`,
					},
					{
						text: "entries",
						link: `${apiRoot}lang/object/entries`,
					},
					{
						text: "entry",
						link: `${apiRoot}lang/object/entry`,
					},
					{
						text: "fromEntries",
						link: `${apiRoot}lang/object/fromEntries`,
					},
					{
						text: "discriminateEntryKey",
						link: `${apiRoot}lang/object/discriminateEntryKey`,
					},
					{
						text: "discriminateEntryValue",
						link: `${apiRoot}lang/object/discriminateEntryValue`,
					},
				],
			},
			{
				text: "Generator",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/generator/`,
					},
					{
						text: "loop",
						link: `${apiRoot}lang/generator/loop`,
					},
					{
						text: "asyncLoop",
						link: `${apiRoot}lang/generator/asyncLoop`,
					},
					{
						text: "loopAccumulator",
						link: `${apiRoot}lang/generator/loopAccumulator`,
					},
					{
						text: "asyncLoopAccumulator",
						link: `${apiRoot}lang/generator/asyncLoopAccumulator`,
					},
					{
						text: "createExternalAsyncGenerator",
						link: `${apiRoot}lang/generator/createExternalAsyncGenerator`,
					},
					{
						text: "map",
						link: `${apiRoot}lang/generator/map`,
					},
					{
						text: "asyncMap",
						link: `${apiRoot}lang/generator/asyncMap`,
					},
					{
						text: "filter",
						link: `${apiRoot}lang/generator/filter`,
					},
					{
						text: "asyncFilter",
						link: `${apiRoot}lang/generator/asyncFilter`,
					},
					{
						text: "concat",
						link: `${apiRoot}lang/generator/concat`,
					},
					{
						text: "asyncConcat",
						link: `${apiRoot}lang/generator/asyncConcat`,
					},
					{
						text: "flat",
						link: `${apiRoot}lang/generator/flat`,
					},
					{
						text: "asyncFlat",
						link: `${apiRoot}lang/generator/asyncFlat`,
					},
					{
						text: "chunk",
						link: `${apiRoot}lang/generator/chunk`,
					},
					{
						text: "asyncChunk",
						link: `${apiRoot}lang/generator/asyncChunk`,
					},
					{
						text: "group",
						link: `${apiRoot}lang/generator/group`,
					},
					{
						text: "asyncGroup",
						link: `${apiRoot}lang/generator/asyncGroup`,
					},
					{
						text: "reduce",
						link: `${apiRoot}lang/generator/reduce`,
					},
					{
						text: "asyncReduce",
						link: `${apiRoot}lang/generator/asyncReduce`,
					},
					{
						text: "execute",
						link: `${apiRoot}lang/generator/execute`,
					},
				],
			},
			{
				text: "Path",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/path/`,
					},
					{
						text: "declarePath",
						link: `${apiRoot}lang/path/declarePath`,
					},
					{
						text: "declareAbsolutePath",
						link: `${apiRoot}lang/path/declareAbsolutePath`,
					},
					{
						text: "declareSegment",
						link: `${apiRoot}lang/path/declareSegment`,
					},
					{
						text: "normalize",
						link: `${apiRoot}lang/path/normalize`,
					},
					{
						text: "create",
						link: `${apiRoot}lang/path/create`,
					},
					{
						text: "createOrThrow",
						link: `${apiRoot}lang/path/createOrThrow`,
					},
					{
						text: "createAbsolute",
						link: `${apiRoot}lang/path/createAbsolute`,
					},
					{
						text: "createAbsoluteOrThrow",
						link: `${apiRoot}lang/path/createAbsoluteOrThrow`,
					},
					{
						text: "createSegment",
						link: `${apiRoot}lang/path/createSegment`,
					},
					{
						text: "createSegmentOrThrow",
						link: `${apiRoot}lang/path/createSegmentOrThrow`,
					},
					{
						text: "is",
						link: `${apiRoot}lang/path/is`,
					},
					{
						text: "isAbsolute",
						link: `${apiRoot}lang/path/isAbsolute`,
					},
					{
						text: "isSegment",
						link: `${apiRoot}lang/path/isSegment`,
					},
					{
						text: "getBaseName",
						link: `${apiRoot}lang/path/getBaseName`,
					},
					{
						text: "getExtensionName",
						link: `${apiRoot}lang/path/getExtensionName`,
					},
					{
						text: "getParentFolderPath",
						link: `${apiRoot}lang/path/getParentFolderPath`,
					},
					{
						text: "concatSegment",
						link: `${apiRoot}lang/path/concatSegment`,
					},
					{
						text: "resolveRelative",
						link: `${apiRoot}lang/path/resolveRelative`,
					},
					{
						text: "resolveFrom",
						link: `${apiRoot}lang/path/resolveFrom`,
					},
					{
						text: "computeRelative",
						link: `${apiRoot}lang/path/computeRelative`,
					},
					{
						text: "createMatcher",
						link: `${apiRoot}lang/path/createMatcher`,
					},
				],
			},
			{
				text: "Pattern",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/pattern/`,
					},
					{
						text: "match",
						link: `${apiRoot}lang/pattern/match`,
					},
					{
						text: "when",
						link: `${apiRoot}lang/pattern/when`,
					},
					{
						text: "whenNot",
						link: `${apiRoot}lang/pattern/whenNot`,
					},
					{
						text: "isMatch",
						link: `${apiRoot}lang/pattern/isMatch`,
					},
					{
						text: "union",
						link: `${apiRoot}lang/pattern/union`,
					},
					{
						text: "exhaustive",
						link: `${apiRoot}lang/pattern/exhaustive`,
					},
					{
						text: "otherwise",
						link: `${apiRoot}lang/pattern/otherwise`,
					},
					{
						text: "matchWithString",
						link: `${apiRoot}lang/pattern/matchWithString`,
					},
					{
						text: "matchWithStringOtherwise",
						link: `${apiRoot}lang/pattern/matchWithStringOtherwise`,
					},
					{
						text: "matchWithNumber",
						link: `${apiRoot}lang/pattern/matchWithNumber`,
					},
					{
						text: "matchWithNumberOtherwise",
						link: `${apiRoot}lang/pattern/matchWithNumberOtherwise`,
					},
					{
						text: "matchWithTaggedObject",
						link: `${apiRoot}lang/pattern/matchWithTaggedObject`,
					},
					{
						text: "matchWithTaggedObjectOtherwise",
						link: `${apiRoot}lang/pattern/matchWithTaggedObjectOtherwise`,
					},
					{
						text: "matchWithEntity",
						link: `${apiRoot}lang/pattern/matchWithEntity`,
					},
					{
						text: "matchWithEntityOtherwise",
						link: `${apiRoot}lang/pattern/matchWithEntityOtherwise`,
					},
					{
						text: "matchWithFact",
						link: `${apiRoot}lang/pattern/matchWithFact`,
					},
					{
						text: "matchWithFactOtherwise",
						link: `${apiRoot}lang/pattern/matchWithFactOtherwise`,
					},
					{
						text: "matchWithError",
						link: `${apiRoot}lang/pattern/matchWithError`,
					},
					{
						text: "matchWithErrorOtherwise",
						link: `${apiRoot}lang/pattern/matchWithErrorOtherwise`,
					},
				],
			},
			{
				text: "Tuple",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/tuple/`,
					},
					{
						text: "from",
						link: `${apiRoot}lang/tuple/from`,
					},
					{
						text: "map",
						link: `${apiRoot}lang/tuple/map`,
					},
				],
			},
			{
				text: "Container",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/container/`,
					},
					{
						text: "createCell",
						link: `${apiRoot}lang/container/createCell`,
					},
					{
						text: "createMap",
						link: `${apiRoot}lang/container/createMap`,
					},
					{
						text: "createSet",
						link: `${apiRoot}lang/container/createSet`,
					},
					{
						text: "createStack",
						link: `${apiRoot}lang/container/createStack`,
					},
					{
						text: "createCircularDoublyLinkedList",
						link: `${apiRoot}lang/container/createCircularDoublyLinkedList`,
					},
					{
						text: "createQueue",
						link: `${apiRoot}lang/container/createQueue`,
					},
				],
			},
			{
				text: "Printer",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/printer/`,
					},
					{
						text: "renderLine",
						link: `${apiRoot}lang/printer/renderLine`,
					},
					{
						text: "renderParagraph",
						link: `${apiRoot}lang/printer/renderParagraph`,
					},
					{
						text: "bold",
						link: `${apiRoot}lang/printer/bold`,
					},
					{
						text: "colorized",
						link: `${apiRoot}lang/printer/colorized`,
					},
					{
						text: "colorizedBold",
						link: `${apiRoot}lang/printer/colorizedBold`,
					},
					{
						text: "Constantes Printer",
						link: `${apiRoot}lang/printer/constants`,
					},
				],
			},
			{
				text: "Kind",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/kind/`,
					},
					{
						text: "create",
						link: `${apiRoot}lang/kind/create`,
					},
					{
						text: "createNamespace",
						link: `${apiRoot}lang/kind/createNamespace`,
					},
					{
						text: "isRuntimeKey",
						link: `${apiRoot}lang/kind/isRuntimeKey`,
					},
					{
						text: "has",
						link: `${apiRoot}lang/kind/has`,
					},
					{
						text: "hasSome",
						link: `${apiRoot}lang/kind/hasSome`,
					},
					{
						text: "createKindIdentifier",
						link: `${apiRoot}lang/kind/createKindIdentifier`,
					},
					{
						text: "parentClass",
						link: `${apiRoot}lang/kind/parentClass`,
					},
				],
			},
		],
		[`${apiRoot}server/`]: [{
			text: "Server",
			link: `${apiRoot}server/`,
		}],
		[`${apiRoot}http/`]: [{
			text: "HTTP",
			link: `${apiRoot}http/`,
		}],
		[`${apiRoot}json-web-token/`]: [{
			text: "JSON Web Token",
			link: `${apiRoot}json-web-token/`,
		}],
		[`${apiRoot}playwright/`]: [{
			text: "Playwright",
			link: `${apiRoot}playwright/`,
		}],
		[`${apiRoot}form/`]: [{
			text: "Form",
			link: `${apiRoot}form/`,
		}],
	},
	outline: {
		label: "Sur cette page",
	},
	docFooter: {
		prev: "Page precedente",
		next: "Page suivante",
	},
	lastUpdated: {
		text: "Derniere mise a jour",
	},
	search: {
		options: {
			locales: {
				root: {
					translations: {
						button: {
							buttonText: "Rechercher",
							buttonAriaLabel: "Rechercher",
						},
						modal: {
							displayDetails: "Afficher les details",
							resetButtonTitle: "Reinitialiser",
							backButtonTitle: "Fermer",
							noResultsText: "Aucun resultat pour",
							footer: {
								selectText: "selectionner",
								selectKeyAriaLabel: "Entree",
								navigateText: "naviguer",
								navigateUpKeyAriaLabel: "fleche haut",
								navigateDownKeyAriaLabel: "fleche bas",
								closeText: "fermer",
								closeKeyAriaLabel: "Echap",
							},
						},
					},
				},
			},
		},
	},
} satisfies ThemeConfig;

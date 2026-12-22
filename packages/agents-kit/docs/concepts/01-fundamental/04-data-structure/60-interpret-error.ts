/**
 * @title Interprétation des erreurs de validation et de conversion.
 *
 * Localiser les données invalides et adapter les messages au contexte ou à la langue.
 */
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DEither from "@duplojs/lang/either";

// Les erreurs conservent leur source : structure, type, contrainte ou codec.
// Les dictionnaires séparent cette information technique de sa représentation finale
// pour une interface utilisateur, une API, des logs ou une traduction.
const userStructure = DDataStructure.object({
	email: DDataStructure.string([DDataStructure.email()]),
	age: DDataStructure.number([DDataStructure.greaterThanOrEqual(18)]),
});

const checkResult = userStructure.check({
	email: "invalid-email",
	age: 12,
});

// Chaque issue conserve donnée, chemin, structure source et éventuel Type/Constraint responsable.
const error = DCommon.pipe(
	checkResult,
	DEither.unwrapByInformationOrThrow("check-error"),
);

// Un interpréteur peut utiliser les dictionnaires fournis par DuploJS.
const interpretError = DDataStructure.createErrorInterpreter(
	DDataStructure.defaultErrorInterpreterDataStructureDictionary,
	DDataStructure.defaultErrorInterpreterCodecDictionary,
);

const interpretedIssues = interpretError(error);

// Résultat email : path="email", data="invalid-email".
const emailIssue = DArray.find(interpretedIssues, ({ path }) => DCommon.equal(path, "email"));
if (emailIssue) {
	const { interpretedSource, interpretedSubSource } = emailIssue.interpretedMessage;
	// Structure principale : "Expected a value matching the configured type."
	// Contrainte email : "Expected a valid email address."
}

// Les dictionnaires peuvent être étendus ou surchargés.
// Le callback reçoit directement la source avec son type précis.
const customDataStructureDictionary = {
	...DDataStructure.defaultErrorInterpreterDataStructureDictionary,

	"@DuplojsLangDataStructure/email-constraint": () => (
		"L'adresse email est invalide."
	),

	"@DuplojsLangDataStructure/greater-than-or-equal-constraint": (
		constraint,
	) => (
		`La valeur doit être supérieure ou égale à ${constraint.definition.threshold}.`
	),
} satisfies DDataStructure.StructureDictionaryParams;

const customInterpretError = DDataStructure.createErrorInterpreter(
	customDataStructureDictionary,
	DDataStructure.defaultErrorInterpreterCodecDictionary,
);

const customInterpretedIssues = customInterpretError(error);

// Le dictionnaire est global ; addMessage personnalise une instance de structure/type/contrainte.

const emailConstraint = DDataStructure.email()
	.addMessage("L'email du compte doit être valide.");

const accountStructure = DDataStructure.object({
	email: DDataStructure.string([emailConstraint]),
});

const accountError = DEither.unwrapByInformationOrThrow(
	accountStructure.check({ email: "invalid-email" }),
	"check-error",
);
const accountIssue = DArray.first(interpretError(accountError));
// subSource : message de l'instance ; interpretedSubSource : message du dictionnaire.
const accountMessages = accountIssue?.interpretedMessage;

// Les erreurs de codecs suivent le même principe.

// Contrairement aux structures, les codecs sont identifiés directement
// par leur instance dans le dictionnaire.
const codecInterpreter = DDataStructure.createErrorInterpreter(
	DDataStructure.defaultErrorInterpreterDataStructureDictionary,
	DDataStructure.defaultErrorInterpreterCodecDictionary,
);

// Structure → Error + issues → interpréteur → messages du contexte (UI, API, logs, traduction).

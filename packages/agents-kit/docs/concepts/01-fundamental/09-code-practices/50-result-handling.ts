/**
 * @title Gérer et propager les résultats entre les couches.
 *
 * Chaque fonction exploite les résultats utiles à son rôle et transmet les autres dans son retour typé.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";

interface Account {
	email: string;
	status: "active" | "blocked" | "unverified";
}

// Le compte existe déjà : A décrit son état, sans prendre en charge sa recherche.
function inspectAccount(account: Account) {
	if (DCommon.equal(account.status, "unverified")) {
		return DCommon.pipe(
			account,
			DEither.result("account-unverified"),
		);
	}

	if (DCommon.equal(account.status, "blocked")) {
		return DCommon.pipe(
			account,
			DEither.result("account-blocked"),
		);
	}

	return DCommon.pipe(
		account,
		DEither.result("account-ready"),
	);
}

// B ne peut travailler qu'avec account-ready. Les autres états deviennent des Left.
function prepareRecipient(account: Account) {
	const selected = DCommon.pipe(
		inspectAccount(account),
		DEither.keepAsRightByInformation("account-ready"),
		DEither.unwrapRight,
	);

	if (DEither.isLeft(selected)) {
		// La patate chaude remonte à l'appelant, avec son information et sa valeur.
		return selected;
	}

	return DCommon.pipe(
		selected.email,
		(email) => DEither.right("recipient-ready", email),
	);
}

// Le contrat inféré expose aussi les cas propagés par B, sans les masquer ni les lever.
type _CheckRecipient = DCommon.ExpectType<
	ReturnType<typeof prepareRecipient>,
	| DEither.Left<"account-unverified", {
		email: string;
		status: "active" | "blocked" | "unverified";
	}>
	| DEither.Left<"account-blocked", {
		email: string;
		status: "active" | "blocked" | "unverified";
	}>
	| DEither.Right<"recipient-ready", string>,
	"strict"
>;

// C extrait directement recipient-ready. Les autres cas sont déjà des Left.
// unwrapByInformation ne change pas leur statut, tandis qu'un unwrapRight extrait tous les Right.
export function notificationMessage(account: Account) {
	const email = DCommon.pipe(
		prepareRecipient(account),
		DEither.unwrapByInformation("recipient-ready"),
	);
	if (DEither.isLeft(email)) {
		return DCommon.pipe(
			email,
			DEither.matchInformation({
				"account-unverified": (unverified) => `Le compte ${unverified.email} reste à vérifier.`,
				"account-blocked": (blocked) => `Le compte ${blocked.email} est bloqué.`,
			}),
		);
	}

	type _CheckEmail = DCommon.ExpectType<
		typeof email,
		string,
		"strict"
	>;

	return `Contacter ${email}.`;
}

// Un autre consommateur accepte aussi le compte bloqué pour en récupérer l'adresse.
// La sélection porte sur l'information, quel que soit le statut initial du résultat.
export function getAccountEmail(account: Account) {
	const selected = DCommon.pipe(
		inspectAccount(account),
		DEither.keepAsRightByInformation(["account-ready", "account-blocked"]),
		DEither.unwrapRight,
	);

	if (DEither.isLeft(selected)) {
		return selected;
	}

	return DCommon.pipe(
		selected.email,
		(email) => DEither.right("account-email", email),
	);
}

type _CheckAccountEmail = DCommon.ExpectType<
	ReturnType<typeof getAccountEmail>,
	| DEither.Left<"account-unverified", {
		email: string;
		status: "active" | "blocked" | "unverified";
	}>
	| DEither.Right<"account-email", string>,
	"strict"
>;

// rightPipe déballe chaque Right avant l'étape suivante : l'innerPipe doit sélectionner
// l'information avant ce déballage. Un Left arrête la suite et reste dans le retour.
export function prepareRecipientWithPipe(account: Account) {
	return DEither.rightPipe(
		account,
		DCommon.innerPipe(
			inspectAccount,
			// Cette sélection exhaustive exige une décision pour chaque état possible.
			DEither.keepAsRightSelection({
				"account-ready": true,
				"account-blocked": false,
				"account-unverified": false,
			}),
		),
		(accepted) => accepted.email,
		DEither.result("recipient-ready"),
	);
}

type _CheckRecipientWithPipe = DCommon.ExpectType<
	ReturnType<typeof prepareRecipientWithPipe>,
	| DEither.Left<"account-unverified", {
		email: string;
		status: "active" | "blocked" | "unverified";
	}>
	| DEither.Left<"account-blocked", {
		email: string;
		status: "active" | "blocked" | "unverified";
	}>
	| DEither.Result<"recipient-ready", string>,
	"strict"
>;

// group réunit les valeurs des Right ou propage le premier Left.
// Les getters diffèrent les appels : ceux placés après un Left ne sont pas exécutés.
export function prepareNotification(sender: Account, recipient: Account) {
	return DEither.rightPipe(
		DEither.group({
			from: () => getAccountEmail(sender),
			to: () => prepareRecipientWithPipe(recipient),
		}),
		DEither.result("notification-ready"),
	);
}

type _CheckNotification = DCommon.ExpectType<
	ReturnType<typeof prepareNotification>,
	| DEither.Left<"account-unverified", {
		email: string;
		status: "active" | "blocked" | "unverified";
	}>
	| DEither.Left<"account-blocked", {
		email: string;
		status: "active" | "blocked" | "unverified";
	}>
	| DEither.Result<"notification-ready", {
		from: string;
		to: string;
	}>,
	"strict"
>;

/*
Result constate un état sans décider de son utilité : toutes ses variantes sont Right.
Une fonction qui décide du succès ou du refus utilise Right/Left pour toutes ses branches ;
ok() représente une réussite sans valeur. Voir ../03-either/01-use.ts.
Un sélecteur exhaustif impose de revoir chaque cas nouveau ; une sélection par information
exprime au contraire que toute autre variante, même future, doit être refusée.
Voir ../03-either/40-result-adaptation.ts pour le reclassement des résultats.
*/

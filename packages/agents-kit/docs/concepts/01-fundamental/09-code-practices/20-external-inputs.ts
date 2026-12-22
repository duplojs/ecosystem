/**
 * @title Valider les entrées et adapter les appels externes.
 *
 * Identifier les données inconnues dès leur réception et exposer les données validées ou les refus dans des Either.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DEither from "@duplojs/lang/either";
import type * as DString from "@duplojs/lang/string";

// HTTP, commandes et variables d'environnement intègrent déjà les data structures :
// fournir le contrat à leur intégration pour recevoir directement les données validées.
// Pour une source sans intégration, effectuer cette validation dans son adaptateur.
const userStructure = DDataStructure.object({
	name: DDataStructure.string([DDataStructure.minCharacters(3)]),
	email: DDataStructure.string([DDataStructure.email()]),
});

type User = DDataStructure.StructureValue<typeof userStructure>;

type _CheckUser = DCommon.ExpectType<
	User,
	{
		readonly name: string & DString.MinCharacters<3>;
		readonly email: string & DString.Email;
	},
	"strict"
>;

// Appel tiers synchrone susceptible de lever : capturer l'exception, puis valider la donnée.
// safeCallback ne valide pas le contenu retourné. Le check reste nécessaire.
export function readExternalUser(read: () => unknown) {
	return DEither.rightPipe(
		DEither.safeCallback(read),
		userStructure.check,
	);
}

// La couche suivante exige le contrat validé, pas unknown, et réutilise ses garanties.
function prepareContact(user: User) {
	return DCommon.pipe(
		user.email,
		DEither.result("contact-ready"),
	);
}

// asyncSafeCallback capture aussi les rejets. Un Left empêche la validation ou la suite.
export function loadExternalContact(load: () => Promise<unknown>) {
	return DEither.rightAsyncPipe(
		DEither.asyncSafeCallback(load),
		userStructure.check,
		prepareContact,
	);
}

// L'exception capturée conserve sa cause inconnue dans un Left pour le diagnostic.
// Aucune donnée unknown ne parvient à prepareContact ou à la branche de réussite.
type _CheckContactResult = DCommon.ExpectType<
	Awaited<ReturnType<typeof loadExternalContact>>,
	| DEither.SafeCallbackError
	| DEither.Left<"check-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
	| DEither.Result<"contact-ready", string & DString.Email>,
	"strict"
>;

// Pour les règles de capture et la consommation finale des exceptions, voir
// ../03-either/50-external-results.ts. Capturer ne justifie pas de relancer une cause
// ni de requalifier toute défaillance en refus métier.

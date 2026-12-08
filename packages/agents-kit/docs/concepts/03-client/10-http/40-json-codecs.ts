/**
 * @title Configurer les JSON codecs du client HTTP
 *
 * Décodage des réponses, codecs personnalisés et référence de typage commune aux clients.
 */
import { createJsonCodec, createJsonCodecs, defaultJsonCodecs, type RouteDeclarationToContract } from "@duplojs/http";
import { createHttpClient } from "@duplojs/http/client";
import type * as DChrono from "@duplojs/lang/chrono";
import * as DEither from "@duplojs/lang/either";
import type * as DCommon from "@duplojs/lang/common";
import { type clockRoute, type amountRoute } from "../../02-server/20-http/60-json-codecs";

// Le contrat décrit les valeurs retournées par le serveur. Les JSON codecs
// permettent de retrouver leurs représentations après le transport : TheDate,
// TheTime, bigint et Date sont pris en charge par défaut.
// L'import de type des routes ne charge pas leurs modules dans le client.

const client = createHttpClient<RouteDeclarationToContract<typeof clockRoute>>({
	baseUrl: "https://api.example.com",
});

const result = await client.get("/clock").iWantInformation("clock.read");

if (DEither.isRight(result)) {
	const response = DEither.unwrapRight(result);
	const { date, time, counter } = response.body;

	type CheckValues = DCommon.ExpectType<
		[typeof date, typeof time, typeof counter],
		[DChrono.TheDate, DChrono.TheTime, 12345678901234567890n],
		"strict"
	>;
}

// requestJsonCodecs vaut true par défaut : le client annonce sa capacité à
// recevoir ce format. Il utilise ses codecs au parsing seulement si le serveur
// confirme le format avec json-codecs dans x-duplojs-body-options.
// Sans ce marqueur, le JSON reste lu normalement. Cette configuration concerne
// les réponses, y compris les données JSON des SSE ; les requêtes continuent
// à envoyer du JSON classique pour les codecs des schémas côté serveur.

// Pour recevoir une valeur personnalisée, fournir le codec capable de la
// reconstruire. Le constructeur et l'encodage doivent correspondre à ceux du
// serveur. Ici, Amount transporte ses cents sous forme de nombre ; le parsing
// doit reconstruire une instance pour rendre ses propriétés et méthodes.

class Amount {
	public constructor(public readonly cents: number) {}

	public toJSON() {
		return this.cents;
	}
}

const jsonCodecs = createJsonCodecs({
	...defaultJsonCodecs.definition,
	amount: createJsonCodec(
		Amount,
		(value) => value.cents,
		(value) => new Amount(value),
	),
});

// Le spread conserve les codecs par défaut. Sans lui, seuls les codecs
// explicitement fournis restent disponibles. La configuration doit correspondre
// aux valeurs que le serveur peut encoder dans les réponses de cette API.

const amountClient = createHttpClient<RouteDeclarationToContract<typeof amountRoute>>({
	baseUrl: "https://api.example.com",
	jsonCodecs,
});

// Le paramètre jsonCodecs configure l'exécution. Il ne met pas automatiquement
// à jour les types des réponses : leur calcul utilise DCommon.ToJson pour
// représenter les transformations du JSON ordinaire. Le toJSON d'Amount ferait
// ainsi devenir cette valeur un number, alors que le codec restitue une instance.

type AmountAsJson = DCommon.ToJson<Amount>;

type CheckAmountAsJson = DCommon.ExpectType<
	AmountAsJson,
	number,
	"strict"
>;

// Les constructeurs pris en charge par les codecs de référence sont exclus
// de cette transformation, dans les bodies comme dans les données SSE.
// Pour simplifier les calculs, cette référence est commune aux clients du
// projet ; elle ne suit pas le paramètre jsonCodecs de chaque instance.
// Par défaut, elle correspond à defaultJsonCodecs.

declare module "@duplojs/http/client" {
	interface OverrideClientResponseJsonCodecs {
		override: typeof jsonCodecs;
	}
}

// L'augmentation remplace cette référence par le type de l'ensemble utilisé.
// Elle permet au calcul de préserver Amount, comme le parsing le fait à
// l'exécution. Elle s'applique à toutes les réponses du projet, indépendamment
// de l'emplacement de la déclaration ou de la création des clients.

const amountResult = await amountClient.get("/amount").iWantInformation("amount.read");

if (DEither.isRight(amountResult)) {
	const response = DEither.unwrapRight(amountResult);
	const amount = response.body.amount;

	type CheckAmount = DCommon.ExpectType<
		typeof amount,
		Amount,
		"strict"
	>;

	const cents = amount.toJSON();

	type CheckCents = DCommon.ExpectType<
		typeof cents,
		number,
		"strict"
	>;
}

// Configurer les codecs et remplacer la référence de typage sont deux actions
// complémentaires. L'augmentation ne configure aucun décodeur ; jsonCodecs
// n'actualise pas cette déclaration. requestJsonCodecs: false retire l'annonce
// automatique de capacité sans changer les types calculés.

// Plusieurs serveurs utilisant les codecs par défaut peuvent partager la même
// référence. Une API externe dont les dates sont des chaînes doit les déclarer
// comme string dans son contrat, même si d'autres clients utilisent TheDate.
// Avec plusieurs ensembles personnalisés, l'override reste partagé par tous les
// clients utilisant les mêmes déclarations du module HTTP. Les réponses de
// chacun doivent rester conformes aux types communs déclarés.
// Un simple alias npm ne garantit pas l'isolation : TypeScript peut réunifier
// les déclarations de plusieurs copies du même package et de la même version.

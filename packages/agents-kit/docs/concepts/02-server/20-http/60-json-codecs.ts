/**
 * @title Préserver les valeurs dans les échanges JSON
 *
 * Transport des valeurs avec les JSON codecs et continuité entre les types
 * des réponses du serveur et les valeurs reçues par le client.
 */
import { createHub, useRouteBuilder, createJsonCodec, createJsonCodecs, defaultJsonCodecs } from "@duplojs/http";
import * as DChrono from "@duplojs/lang/chrono";
import type * as DCommon from "@duplojs/lang/common";

// Un contrat de route décrit les valeurs produites par le serveur. Le JSON
// classique ne suffit pas à conserver toutes leurs représentations : une date
// devient une chaîne et un bigint ne peut pas être directement sérialisé.
// Une réponse peut donc avoir le bon contrat TypeScript sans que son transport
// fournisse au client les valeurs correspondantes à l'exécution.
// Les JSON codecs assurent leur encodage et leur reconstruction au parsing.

export const clockRoute = useRouteBuilder("GET", "/clock")
	.handler(
		(__, { response }) => response.ok("clock.read", {
			date: DChrono.createDate("2026-12-08"),
			time: DChrono.createTime(2, "hour"),
			counter: 12345678901234567890n,
		}),
	);

const hub = createHub({ environment: "DEV" })
	.register(clockRoute);

// Le handler retourne ses valeurs sans les stringifier lui-même. Le Hub utilise
// defaultJsonCodecs, qui prend en charge TheDate, TheTime, bigint et Date.
// Le connecteur utilise cette configuration lors de l'envoi des réponses.

// Le client annonce sa capacité avec x-duplojs-response-json-codecs: 1.
// Cette annonce est active par défaut ; requestJsonCodecs permet de la choisir
// pour un client ou pour une requête. Elle autorise le serveur à utiliser ses
// codecs, sans lui imposer ce format pour toutes les réponses.
// Le serveur indique son choix effectif avec l'option json-codecs du header
// x-duplojs-body-options. Le client choisit son parsing d'après cette option.
// Sans elle, il lit du JSON classique, même s'il avait annoncé sa capacité.
// Le header predicted identifie une réponse prévue ; il ne décrit pas son
// format de sérialisation. Les deux décisions restent indépendantes.

// Les données JSON des SSE suivent le même mécanisme. Les flux texte et
// binaires conservent leur représentation. Dans un navigateur, corsPlugin
// autorise les headers nécessaires et expose x-duplojs-body-options au client.
// Les requêtes continuent à envoyer du JSON classique : les codecs des data
// structures décodent leurs entrées pendant la validation côté serveur.
// Ces codecs de schéma et les JSON codecs de transport ont des rôles distincts.

// Pour ajouter une représentation, associer son constructeur à un encodage
// compatible JSON et à un décodage vers le type associé. Ici, Amount possède
// déjà un toJSON qui retourne un nombre : le JSON ordinaire perdrait sa classe.

export class Amount {
	public constructor(public readonly cents: number) {}

	public toJSON() {
		return this.cents;
	}
}

const amountJsonCodec = createJsonCodec(
	Amount,
	(value) => value.cents,
	(value) => new Amount(value),
);

const jsonCodecs = createJsonCodecs({
	...defaultJsonCodecs.definition,
	amount: amountJsonCodec,
});

const serialized = jsonCodecs.jsonStringify({ amount: new Amount(1250) });

type CheckSerialized = DCommon.ExpectType<
	typeof serialized,
	string,
	"strict"
>;

const restored = jsonCodecs.jsonParse(serialized);

type CheckRestored = DCommon.ExpectType<
	typeof restored,
	unknown,
	"strict"
>;

// La stringification reconnaît le constructeur, même en présence de toJSON,
// et remplace l'instance par une enveloppe identifiable contenant son encodage.
// Le parsing reconnaît cette enveloppe et reconstruit un Amount avec cents: 1250.
// Ce parcours traite aussi les valeurs imbriquées dans les objets et tableaux.
// jsonParse retourne unknown : reconstruire des instances ne valide pas à lui
// seul la structure complète d'un document JSON.
// Sans codec correspondant, le parsing conserve l'enveloppe au lieu de
// reconstruire la valeur. Les deux côtés doivent conserver des noms de
// constructeurs et des encodages compatibles, y compris après compilation.

export const amountRoute = useRouteBuilder("GET", "/amount")
	.handler(
		(__, { response }) => response.ok("amount.read", {
			amount: new Amount(1250),
		}),
	);

hub.setJsonCodecs(jsonCodecs)
	.register(amountRoute);

// Configurer le Hub avant de le transmettre au connecteur, puis fournir au
// client l'ensemble correspondant. Le spread conserve ici les codecs fournis
// pour les étendre ; fournir seulement amount remplacerait tout l'ensemble.

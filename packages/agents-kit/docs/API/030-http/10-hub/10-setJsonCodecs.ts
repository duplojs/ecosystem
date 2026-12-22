/**
 * @title Hub.setJsonCodecs
 *
 * Choisir les codecs JSON utilisés pour sérialiser les réponses du serveur.
 */
import { createHub, useRouteBuilder, type Hub } from "@duplojs/http";
import type * as DCommon from "@duplojs/lang/common";
import { jsonCodecs } from "../70-json-codecs/10-createJsonCodecs";
import { Amount } from "../70-json-codecs/10-createJsonCodec";

export const amountRoute = useRouteBuilder("GET", "/amount")
	.handler(
		(__, { response }) => response.ok("amount.read", {
			amount: new Amount(1250),
		}),
	);

const hub = createHub({ environment: "DEV" })
	.setJsonCodecs(jsonCodecs)
	.register(amountRoute);

type CheckHub = DCommon.ExpectType<
	typeof hub,
	Hub<{ readonly environment: "DEV" }>,
	"strict"
>;

// Appeler setJsonCodecs avant de transmettre le Hub au connecteur.
// La méthode remplace defaultJsonCodecs et retourne le même Hub.

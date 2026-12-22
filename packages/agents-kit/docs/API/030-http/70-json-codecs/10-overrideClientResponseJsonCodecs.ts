/**
 * @title OverrideClientResponseJsonCodecs
 *
 * Aligner le typage des réponses du client sur les codecs JSON personnalisés.
 */
import { type RouteDeclarationToContract } from "@duplojs/http";
import { createHttpClient } from "@duplojs/http/client";
import * as DEither from "@duplojs/lang/either";
import type * as DCommon from "@duplojs/lang/common";
import { type amountRoute } from "../10-hub/10-setJsonCodecs";
import { jsonCodecs } from "./10-createJsonCodecs";
import { type Amount } from "./10-createJsonCodec";

declare module "@duplojs/http/client" {
	interface OverrideClientResponseJsonCodecs {
		override: typeof jsonCodecs;
	}
}

const client = createHttpClient<RouteDeclarationToContract<typeof amountRoute>>({
	baseUrl: "https://api.example.com",
	jsonCodecs,
});

const result = await client.get("/amount").iWantInformation("amount.read");

if (DEither.isRight(result)) {
	const response = DEither.unwrapRight(result);
	const amount = response.body.amount;

	type CheckAmount = DCommon.ExpectType<
		typeof amount,
		Amount,
		"strict"
	>;
}

// L'augmentation remplace la référence de typage pour tous les clients du projet.

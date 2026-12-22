/**
 * @title corsPlugin
 *
 * Configurer les headers CORS et les réponses aux requêtes OPTIONS.
 */
import { createHub, useRouteBuilder } from "@duplojs/http";
import { corsPlugin, IgnoreRouteCorsMetadata } from "@duplojs/http/cors";

const hub = createHub({ environment: "DEV" })
	.plug(
		corsPlugin({
			// String, RegExp, tableau, true ou callback async : décision attendue avant envoi.
			allowOrigin: ["https://app.example.com"],
			// String, tableau ou true. Au moins une option du plugin est requise.
			allowHeaders: ["content-type", "authorization"],
			// Méthode/tableau, ou true : calcul par chemin depuis les routes non ignorées.
			allowMethods: true,
			credentials: true,
			exposeHeaders: ["information"],
			maxAge: 600,
		}),
	);

const privateRoute = useRouteBuilder("GET", "/internal", {
	// Exclut la route des hooks CORS et du calcul des méthodes.
	metadata: [IgnoreRouteCorsMetadata()],
})
	.handler(
		(__, { response }) => response.noContent("internal"),
	);

hub.register(privateRoute);

/*
Le plugin ajoute OPTIONS /* → 204 / cors, avec allowMethods/allowHeaders/maxAge.
Le hook allowOrigin/credentials/exposeHeaders s'applique aussi à cette route générée
et aux routes ordinaires non ignorées. Une route OPTIONS personnelle gère son propre traitement.
x-duplojs-response-json-codecs et x-duplojs-body-options sont autorisés ; ce dernier est exposé.
*/

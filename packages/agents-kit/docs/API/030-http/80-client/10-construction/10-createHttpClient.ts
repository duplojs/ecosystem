/**
 * @title createHttpClient
 *
 * Créer un client HTTP avec ou sans contrat et configurer son protocole.
 */
import { createHttpClient } from "@duplojs/http/client";
import { defaultJsonCodecs } from "@duplojs/http";

// Sans contrat, chemins, paramètres et réponses ne bénéficient pas du typage
// spécifique à une API. Le contenu d'une réponse est notamment unknown.
const external = createHttpClient({
	baseUrl: "https://example.com",
	// API sans marqueur : désactiver son exigence pour les sélections et hooks ciblés.
	disabledPredictedMode: true,
});

const externalRequest = external.get("/health");

// Un contrat peut être écrit à la main ou déduit d'une route DuploJS avec
// RouteDeclarationToContract. Les types des routes peuvent aussi être générés
// pour les partager avec le client sans lui fournir le code du serveur.
interface Routes {
	method: "GET";
	path: "/users/{id}";
	params: { id: number };
	responses: {
		code: "200";
		information: "user.found";
		body: { name: string };
	};
}

const client = createHttpClient<Routes>({
	baseUrl: "https://api.example.com",
	credentials: "include",
	informationHeaderKey: "information",
	predictedHeaderKey: "predicted",
	disabledPredictedMode: false,
	requestJsonCodecs: true,
	jsonCodecs: defaultJsonCodecs,
});

const request = client.get(
	"/users/{id}",
	{
		params: { id: 1 },
		initParams: {
			credentials: "omit",
			cache: "no-store",
		},
	},
);

/*
baseUrl préfixe le chemin. credentials/cache donnent les valeurs RequestInit par défaut ;
initParams les remplace par appel. hooks installe les callbacks globaux.
clientCacheInitialValues initialise le cache mémoire ; le contrat ne valide pas le body reçu.
*/

/*
Les valeurs ci-dessus sont les défauts de protocole : informationHeaderKey, predictedHeaderKey,
disabledPredictedMode, requestJsonCodecs et jsonCodecs. Un hook serveur peut réutiliser
code/information avec un autre body, sans marqueur : voir
../../../../concepts/02-server/20-http/70-predicted-responses.ts.
Pour des codecs personnalisés, configurer aussi OverrideClientResponseJsonCodecs.
*/

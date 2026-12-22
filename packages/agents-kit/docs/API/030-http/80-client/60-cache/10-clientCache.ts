/**
 * @title Cache applicatif
 *
 * Choisir la clé, contourner ou actualiser le stockage en mémoire du client.
 */
import { createHttpClient } from "@duplojs/http/client";

const client = createHttpClient({
	baseUrl: "https://api.example.com",
});

const first = client.get("/users", {
	query: {
		page: 1,
	},
	clientCache: "auto",
});

const refresh = client.get("/users", {
	query: {
		page: 1,
	},
	clientCache: "auto",
	// Ignore la lecture, permet l’écriture.
	refreshClientCache: true,
});

const bypass = client.get("/users", {
	clientCache: () => "users",
	// Ni lecture ni écriture.
	bypassClientCache: true,
});

const custom = client.get("/users", {
	clientCache: ({
		path,
		hookParams,
	}) => `${path}:${String(hookParams?.userId)}`,
});

/*
Cache applicatif : Map propre au client, initialisée par clientCacheInitialValues,
sans expiration ni persistance. Sans clientCache, aucun cache applicatif.
"auto" appelle autoCreateCacheKey : méthode, path substitué, query triée et body JSON.
Headers/hookParams ignorés : personnaliser la clé pour séparer les utilisateurs.
Une sérialisation impossible donne null et désactive le cache pour cet appel.
*/

/*
En cache : pas de fetch, fromCache=true, raw reconstruit avec les headers (pas la Response réseau).
Seules les réponses ordinaires 2xx sont stockées, pas SSE/stream ; les hooks s'exécutent encore.
cache/initParams.cache règle RequestInit.cache, indépendamment de ce Map.
// Une clé null désactive aussi le cache pour cette requête.
*/
const uncached = client.get("/users", { clientCache: () => null });

/**
 * @title Démarrer un serveur HTTP avec Node.
 *
 * Enregistrer les routes dans un Hub puis lancer le connecteur Node.
 */
import { createHub, routeStore } from "@duplojs/http";
import { createHttpServer } from "@duplojs/http/node";
import { previewUserRoute } from "./20-route";
import { checkedNameRoute } from "./30-routines/10-checker";
import { presetNameRoute } from "./30-routines/20-preset";
import { processNameRoute } from "./30-routines/30-process";
import { preflightGreetingRoute, preflightNameRoute } from "./30-routines/40-preflight";

// Le Hub rassemble routes, plugins et cycle de vie indépendamment du runtime.
// plug(plugin) ajoute une capacité ; register accepte aussi une route ou un objet de routes.
// Déclarer les routes dans leurs modules et démarrer le serveur uniquement au point d’entrée.
export const hub = createHub({ environment: "DEV" })
	.register([
		previewUserRoute,
		checkedNameRoute,
		presetNameRoute,
		processNameRoute,
		preflightNameRoute,
		preflightGreetingRoute,
	]);

// Exécuter ce fichier avec tsx 10-init.ts.
await createHttpServer(hub, {
	host: "127.0.0.1",
	port: 3000,
});

// Configuration HOST/PORT/ENVIRONMENT validée : ../30-environment/20-variable.ts.
// Transport des valeurs par codecs JSON du Hub : 60-json-codecs.ts.

// Alternative : les imports ci-dessus finalisent déjà leurs routes par handler.
const collectedHub = createHub({ environment: "DEV" }).register(routeStore.getAll());

/*
Le store ne découvre pas les fichiers : un import de type ou un builder inachevé n'ajoute rien.
IgnoreByRouteStoreMetadata exclut une route de la collecte. register prend un instantané,
sans les déclarations futures ; pour plusieurs Hubs, préférer des ensembles explicites comme ci-dessus.
*/

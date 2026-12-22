/**
 * @title createHookHubLifeCycle
 *
 * Définir beforeBuildRoute, beforeServerBuildRoutes, beforeStartServer, afterStartServer et serverError.
 */
import { createHookHubLifeCycle, createHub } from "@duplojs/http";

declare const monitoring: {
	reportServerError(error: unknown, url: string): Promise<void>;
};

// La fonction retourne l'objet fourni : l'enregistrement est explicite.
const startupHooks = createHookHubLifeCycle({

	/*
	Avant construction de chaque route, hors requête. Chaque callback reçoit le retour du précédent
	(route ou promesse). Le routeur par défaut utilise cette route pour la fonction d'exécution,
	mais garde la route initiale pour les chemins et le lecteur de body.
	*/
	beforeBuildRoute(route) {
		return route;
	},
	beforeServerBuildRoutes(hub) {
		hub.setNotfoundHandler(({ response }) => response.notFound("route.missing"));
	},

	/*
	Erreur non interceptée d'exécution du routeur ; ni construction ni démarrage.
	routerInitializationData décrit l'entrée du routeur, pas une réponse. next poursuit les hooks,
	exit les arrête ; les promesses sont attendues. Aucun n'envoie de réponse : le repli du
	connecteur s'exécute ensuite, même après exit ou échec d'un callback serverError.
	*/
	async serverError({ error, routerInitializationData, next }) {
		await monitoring.reportServerError(error, routerInitializationData.url);
		return next();
	},
});

const hub = createHub({ environment: "DEV" })
	.addHubHooks(startupHooks);

/*
Démarrage : beforeServerBuildRoutes → construction du routeur → beforeStartServer
→ initialisation du serveur → afterStartServer. Ces hooks reçoivent Hub et paramètres HTTP
(host, port, maxBodySize, uploadFolder, noms des headers). Effets sur le Hub possibles ;
retours Hub/void ignorés, promesses attendues dans l'ordre. Une exception/rejet arrête le démarrage.
*/

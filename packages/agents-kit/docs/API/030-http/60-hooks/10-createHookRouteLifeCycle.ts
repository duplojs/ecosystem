/**
 * @title createHookRouteLifeCycle
 *
 * Définir beforeRouteExecution, error, beforeSendResponse, sendResponse et afterSendResponse.
 */
import { createHookRouteLifeCycle, useRouteBuilder } from "@duplojs/http";

declare const monitoring: {
	reportRouteError(error: unknown, path: string): Promise<void>;
};

const maintenanceHooks = createHookRouteLifeCycle({

	/*
	Avant les preflight steps et steps : next poursuit les hooks, exit les arrête puis lance les steps.
	response saute hooks restants, steps et handler, puis passe aux phases de réponse.
	C'est une HookResponse (code string), distincte des helpers du handler.
	*/
	beforeRouteExecution({ request, response, next }) {
		if (request.headers["x-maintenance"] === "active") {
			return response("503", "service.maintenance", { retry: true });
		}

		return next();
	},
	// Headers préparés avant le transport : setHeader, setHeaders ou deleteHeader.
	beforeSendResponse({ currentResponse, next }) {
		currentResponse.setHeader("cache-control", "no-store");
		return next();
	},

	/*
	Exception unknown de beforeRouteExecution/steps, pas une réponse anticipée normale.
	next essaie le hook error suivant ; exit arrête la liste ; response l'arrête et choisit la réponse.
	Sans réponse de hook : 500 / server-error avec l'erreur en body. Distinct du serverError du Hub.
	*/
	async error({ request, error, response }) {
		await monitoring.reportRouteError(error, request.url);
		return response("500", "account.unavailable");
	},

	/*
	afterSendResponse partage request/currentResponse avec beforeSendResponse et sendResponse.
	currentResponse expose code/information/body/headers. Observer ici ne garantit pas la fin
	physique des flux ; modifier la réponse ne la renvoie pas et peut arriver après sa transmission.
	*/
	afterSendResponse({ currentResponse, next }) {
		const code = currentResponse.code;
		return next();
	},
});

useRouteBuilder("GET", "/account", { hooks: [maintenanceHooks] })
	.handler((__, { response }) => response.ok("account.available", { available: true }));

/*
La fabrique retourne l'objet typé sans l'enregistrer ; l'exemple l'attache à une route.
Hub.addRouteHooks l'enregistre globalement. Les callbacks async sont attendus dans l'ordre.
*/

/*
Phases de réponse : beforeSendResponse → sendResponse → afterSendResponse.
next poursuit la liste ; exit l'arrête puis passe à la phase suivante (promesses acceptées).
Un exit avant un hook de transport peut l'empêcher de s'exécuter. sendResponse personnalise
le transport ; moteur/connecteur fournissent leurs hooks, sans implémentation applicative obligatoire.
Une exception dans ces phases remonte au serveur, sans repasser par error.
*/

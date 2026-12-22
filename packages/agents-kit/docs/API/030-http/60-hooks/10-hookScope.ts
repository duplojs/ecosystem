/**
 * @title Portée et ordre des hooks de route
 *
 * Associer les hooks aux routes et comprendre leur composition.
 */
import { createHub, usePreflightBuilder, useProcessBuilder } from "@duplojs/http";

const auditProcess = useProcessBuilder({
	hooks: [{
		beforeSendResponse({ currentResponse, next }) {
			currentResponse.setHeader("x-audit-policy", "enabled");
			return next();
		},
	}],
}).exports([]);

// Hooks copiés dans chaque route issue de ce preflight.
const preflight = usePreflightBuilder({
	hooks: [{
		beforeSendResponse({ currentResponse, next }) {
			currentResponse.setHeader("x-service", "accounts");
			return next();
		},
	}],
}).exec(auditProcess);

// Hooks locaux à cette route.
const route = preflight.useRouteBuilder("GET", "/accounts", {
	hooks: [{
		beforeSendResponse({ currentResponse, next }) {
			currentResponse.setHeader("cache-control", "no-store");
			return next();
		},
	}],
}).handler((__, { response }) => response.ok("accounts.available", { available: true }));

const hub = createHub({ environment: "DEV" })
	// Objet ou tableau ; retourne le Hub. Les plugins peuvent aussi ajouter ces hooks globaux.
	.addRouteHooks({
		beforeSendResponse({ currentResponse, next }) {
			currentResponse.setHeader("x-application", "portal");
			return next();
		},
	})
	.register(route);

/*
Ordre par phase : route locale → preflight → preflight steps → route steps → hooks globaux du Hub.
Un process apporte ses hooks puis ceux de ses steps imbriquées ; tous participent au cycle
de la route, sans cycle autonome. Les hooks sont collectés à la construction, même si
une réponse anticipée empêche ensuite l'exécution de la step.
*/

/*
Cycle normal : beforeRouteExecution → preflight steps → steps/handler
→ beforeSendResponse → sendResponse → afterSendResponse.
Réponse anticipée : saute les steps restantes, puis phases de réponse.
Exception d'exécution : error avant réponse ; exception de réponse : remonte hors de la route.
next/exit contrôlent seulement la liste de leur phase.
*/

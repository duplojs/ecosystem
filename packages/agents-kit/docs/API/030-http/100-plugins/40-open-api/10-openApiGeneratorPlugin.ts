/**
 * @title openApiGeneratorPlugin
 *
 * Générer une documentation OpenAPI à partir des routes.
 */
import { createHub, useRouteBuilder } from "@duplojs/http";
import { openApiGeneratorPlugin, OpenApiEndpointContractMetadata, IgnoreByOpenApiGeneratorMetadata } from "@duplojs/http/openApiGenerator";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DPath from "@duplojs/lang/path";

const user = DDataStructure.object({
	name: DDataStructure.string(),
});

const route = useRouteBuilder("GET", "/users/{id}")
	.extract({
		params: {
			id: DDataStructure.number(),
		},
	})
	.handler(
		({ id }, { response }) => response.ok("user.found", {
			name: `User ${id}`,
		}),
		OpenApiEndpointContractMetadata({
			code: "200",
			information: "user.found",
			body: user,
		}),
	);

const internal = useRouteBuilder("GET", "/internal", {
	metadata: [IgnoreByOpenApiGeneratorMetadata()],
})
	.handler(
		(__, { response }) => response.noContent("internal"),
	);

const hub = createHub({ environment: "DEV" })
	.register([route, internal])
	.plug(
		openApiGeneratorPlugin({
			title: "Users API",
			version: "1.0.0",
			// Page Swagger UI.
			routePath: "/swagger",
			// Fichier JSON.
			outputFile: DPath.declarePath("openapi.json"),
			security: {
				type: "bearer",
				bearerFormat: "JWT",
			},
		}),
	);

/*
Génération OpenAPI 3.1 à la construction, en DEV/BUILD : routePath ou outputFile requis,
et au moins une route retenue ; OPTIONS est exclu. Sorties cumulables : fichier JSON et Swagger UI.
Entrées : extractions. Réponses : metadata, sans inférence du handler.
OpenApiEndpointContractMetadata accepte un ou plusieurs contrats sur route/step : body normal,
serverSentEvents/events, stream/flux ou streamText/flux. IgnoreByOpenApiGeneratorMetadata exclut route/step.
*/

/*
defaultExtractMetadata remplace le refus 422 / extract-error par défaut.
title/version/summary/contact/license/servers/security configurent le document ;
swaggerUiVersion configure la page.
*/

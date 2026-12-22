/**
 * @title Créer un client HTTP typé.
 *
 * Configurer l'adresse de l'API et les headers communs aux requêtes.
 */
import { createHttpClient } from "@duplojs/http/client";
import { type Routes } from "./routes";

export const client = createHttpClient<Routes>({
	baseUrl: "http://127.0.0.1:3000",
});

client.addDefaultHeader("x-application", "portal");

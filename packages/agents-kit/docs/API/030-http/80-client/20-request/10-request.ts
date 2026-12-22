/**
 * @title HttpClient.request, get, post, put, patch et delete
 *
 * Construire et lancer une requête avec ses données et options.
 */
import { createHttpClient } from "@duplojs/http/client";
import * as DCommon from "@duplojs/lang/common";

type Routes = {
	method: "POST";
	path: "/users/{id}";
	params: { id: number };
	query: { notify?: boolean };
	headers: { "x-source": string };
	body: { name: string };
	responses: {
		code: "200";
		information: "user.updated";
		body: { name: string };
	};
} | {
	method: "POST";
	path: "/documents";
	body: DCommon.TheFormData<{ title: string }>;
	responses: {
		code: "204";
		information: "document.created";
		body: undefined;
	};
};

const client = createHttpClient<Routes>({
	baseUrl: "https://api.example.com",
});

const update = client.post(
	"/users/{id}",
	{
		params: {
			id: 42,
		},
		query: {
			notify: true,
		},
		headers: {
			"x-source": "profile",
		},
		body: {
			name: "Ada",
		},
		initParams: {
			credentials: "include",
		// Son signal prime même sur initParams.signal.
		},
		// Remplace la préférence client ; false omet x-duplojs-response-json-codecs.
		abortController: new AbortController(),
		requestJsonCodecs: false,
		// Contexte des hooks.
		hookParams: { screen: "profile" },
	},
);

const upload = client.request({
	method: "POST",
	path: "/documents",
	body: DCommon.createFormData({ title: "Report" }),
});

/*
request reçoit method/path dans l'objet ; get/post/put/patch/delete reçoivent path puis paramètres,
et filtrent les chemins par méthode. Le contrat impose les champs requis/facultatifs.
params substitue {nom} ; query répète les valeurs des tableaux, sans encoder les composants.
*/

/*
Body par défaut : null/boolean/number/objet simple/tableau → JSON ; string → text/plain.
Un content-type contenant json force aussi le JSON. TheFormData utilise le format DuploJS ;
sans body, la requête l'omet. initParams configure fetch.
*/

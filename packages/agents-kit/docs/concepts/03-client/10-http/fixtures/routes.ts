/**
 * @title Contrat de l'API appelée.
 *
 * Décrire les entrées et les réponses connues du serveur.
 */
export interface Routes {
	method: "GET";
	path: "/users/{id}";
	params: { id: string };
	responses: {
		code: "200";
		information: "user.found";
		body: { name: string };
	} | {
		code: "404";
		information: "user.missing";
		body: { message: string };
	};
}

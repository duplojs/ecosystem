/**
 * @title Réponses prédites et réponses de hooks.
 *
 * Distinguer les réponses du contrat de route et celles produites par les hooks serveur.
 */
import { useRouteBuilder, type RouteDeclarationToContract } from "@duplojs/http";
import * as DCommon from "@duplojs/lang/common";

/*
Les retours des étapes d'une route, dont le handler et les refus des extractions,
checkers ou process, permettent de prédire ses réponses dans le contrat TypeScript.
Un refus métier peut donc être prédit : cela ne signifie pas que c'est un succès.
Les hooks peuvent interrompre ce flux avec une réponse qui n'entre pas dans ce contrat,
même si le développeur sait qu'elle existe. Leur fabrique produit une HookResponse.
*/
export const profileRoute = useRouteBuilder("GET", "/profile", {
	hooks: [{
		beforeRouteExecution({ request, response, next }) {
			if (DCommon.equal(request.headers["x-preview"], "true")) {
				// HookResponse : interrompt la route, sans marqueur predicted automatique.
				return response("200", "profile.found", "Preview supplied by a hook");
			}
			return next();
		},
	}],
})
	// PredictedResponse : appartient au contrat et reçoit le header predicted: 1.
	.handler((__, { response }) => response.ok("profile.found", { name: "Alice" }));

// Même code et information, mais des bodies différents : le hook ne figure pas dans ce contrat.
type _CheckContract = DCommon.ExpectType<
	RouteDeclarationToContract<typeof profileRoute>["responses"],
	{
		readonly code: "200";
		readonly information: "profile.found";
		readonly body: { readonly name: "Alice" };
	},
	"strict"
>;

/*
Ici, le code 200 et l'information profile.found ne suffisent pas à reconnaître le body :
le handler fournit un objet, tandis que le hook fournit un texte.
Le mode Predicted du client exige le marqueur pour les sélections et hooks ciblés,
afin de ne pas attribuer au texte du hook le type de l'objet prévu par la route.
Sans marqueur, la sélection retourne unexpect-response, même si code et information correspondent.
disabledPredictedMode: true permet d'appeler un serveur sans ce protocole, mais retire cette distinction.
Le marqueur indique la provenance prédite de la réponse, il ne valide pas son body au runtime.
*/

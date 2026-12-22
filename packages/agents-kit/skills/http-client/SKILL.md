---
name: duplojs-http-client
description: "Appeler une API HTTP et traiter ses réponses ou flux avec DuploJS."
---

# Client HTTP DuploJS

## Trouver les concepts

La documentation de `@duplojs/agents-kit` fait autorité. Les chemins `docs/` ci-dessous partent du package installé, même si ce skill est copié. Le setup indique son routeur dans `AGENTS.md` ou `CLAUDE.md`. À défaut :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

Lire uniquement les ressources correspondant à la tâche. Pour un sujet absent du tableau, chercher dans `docs/concepts.llms.md` ou `docs/API.llms.md`, puis ouvrir la page choisie.

## Appeler l'API

Retrouver le contrat des routes et le client existant. Lire les ressources utiles ci-dessous, préparer les paramètres, attacher les réactions locales puis sélectionner et traiter le résultat voulu.

| Besoin | Ressource à lire |
| --- | --- |
| Créer/configurer un client depuis les routes DuploJS | `docs/concepts/03-client/10-http/10-init.ts` |
| Appeler une API externe, sans information ou marqueur Predicted | `docs/concepts/03-client/10-http/70-external-api.ts` |
| Envoyer query, body ou FormData | `docs/concepts/03-client/10-http/20-request.ts` |
| Sélectionner par information et propager les refus | `docs/concepts/03-client/10-http/50-by-information.ts` |
| Sélectionner par code HTTP | `docs/concepts/03-client/10-http/60-by-code.ts` |
| Ajouter hooks et intercepteurs | `docs/concepts/03-client/10-http/30-hook.ts` |
| Consommer SSE/stream et gérer leur fermeture | `docs/concepts/03-client/10-http/80-streams.ts` |
| Configurer les codecs JSON | `docs/concepts/03-client/10-http/40-json-codecs.ts` |

Pour les variantes de sélection, le cache et les options d'appel, consulter `docs/API/030-http/80-client/index.llms.md`.

Vérifier le typage et les réponses voulues/refusées, dont les erreurs de requête. Contrôler les headers réels du fournisseur et la validation runtime requise par le contrat ; pour un flux, vérifier aussi consommation et fermeture.

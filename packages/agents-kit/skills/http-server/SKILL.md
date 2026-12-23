---
name: duplojs-http-server
description: "Créer ou modifier une API HTTP avec DuploJS."
---

# Serveur HTTP DuploJS

## Trouver les concepts

Appliquer la démarche du skill et lire les ressources indiquées lorsque leur condition est rencontrée. Pour rechercher un concept ou un mécanisme non couvert, consulter `docs/concepts.llms.md` du package `@duplojs/agents-kit`.

Le setup indique ce chemin dans `AGENTS.md` ou `CLAUDE.md`, relativement à leur dossier. Les chemins `docs/` partent du package installé, même avec `--copy`. Les références du skill partent de son dossier ; les liens d'un document se résolvent depuis ce document.

Si le chemin du routeur manque, le retrouver depuis le projet consommateur :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

## Références

| Besoin | Ressource à lire |
| --- | --- |
| Créer une route et valider ses entrées | `docs/concepts/02-server/20-http/20-route.ts` |
| Adapter le contexte ou les résultats applicatifs propres à la route avec `cut` | `docs/concepts/02-server/20-http/80-application.ts` |
| Encadrer une recherche ou une vérification indépendante de la route : checker | `docs/concepts/02-server/20-http/30-routines/10-checker.ts` |
| Définir la sélection et le refus HTTP habituels du checker : preset | `docs/concepts/02-server/20-http/30-routines/20-preset.ts` |
| Réutiliser une séquence de steps : process | `docs/concepts/02-server/20-http/30-routines/30-process.ts` |
| Appliquer des process avant chaque route d'une famille : preflight | `docs/concepts/02-server/20-http/30-routines/40-preflight.ts` |
| Assembler Hub, routes et connecteur | `docs/concepts/02-server/20-http/10-init.ts` |
| Distinguer réponses des steps et réponses des hooks | `docs/concepts/02-server/20-http/70-predicted-responses.ts` |
| Générer OpenAPI | `docs/concepts/02-server/20-http/50-open-api.ts` |

## Construire le flux HTTP

Retrouver la route, ses entrées/réponses et le builder de sa famille avant de le modifier. Lire les ressources utiles du tableau, réutiliser les contrats du projet, puis vérifier le flux exposé.

**Choisir les steps selon leur responsabilité, même pour une seule route.** Utiliser en priorité un checker pour encadrer une fonction de recherche ou de vérification réutilisable dans d'autres contextes. Le checker expose des issues nommées ; un preset checker fixe leur interprétation HTTP habituelle, par exemple « entité trouvée, sinon 404 ». Réserver `cut` aux opérations propres au contexte particulier de la route. Le nombre d'utilisations actuelles ne détermine pas ce choix.

Pour les hooks, bodies, flux ou plugins non couverts ici, partir de `docs/API/030-http/10-hub/index.llms.md`, `docs/API/030-http/20-route/index.llms.md` ou du domaine pertinent dans le sommaire API. Pour modifier une responsabilité métier, lire `docs/concepts/05-type-driven-design/01-architecture/10-boundaries.md`.

Vérifier le typage, l'enregistrement de la route, les refus d'entrées et les réponses statut/information/body. Un refus doit empêcher les étapes qui nécessitent son résultat positif.

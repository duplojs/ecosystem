---
name: duplojs-http-server
description: "Créer ou modifier une API HTTP avec DuploJS."
---

# Serveur HTTP DuploJS

## Trouver les concepts

La documentation de `@duplojs/agents-kit` fait autorité. Les chemins `docs/` ci-dessous partent du package installé, même si ce skill est copié. Le setup indique son routeur dans `AGENTS.md` ou `CLAUDE.md`. À défaut :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

Lire uniquement les ressources correspondant à la tâche. Pour un sujet absent du tableau, chercher dans `docs/concepts.llms.md` ou `docs/API.llms.md`, puis ouvrir la page choisie.

## Construire le flux HTTP

Retrouver la route, ses entrées/réponses et le builder de sa famille avant de le modifier. Lire la ligne utile ci-dessous, réutiliser les contrats du projet, puis vérifier le flux exposé.

| Besoin | Ressource à lire |
| --- | --- |
| Créer une route et valider ses entrées | `docs/concepts/02-server/20-http/20-route.ts` |
| Enrichir le floor avec `cut`, appeler l'application, adapter ses résultats | `docs/concepts/02-server/20-http/80-application.ts` |
| Réutiliser une opération à résultats nommés : checker | `docs/concepts/02-server/20-http/30-routines/10-checker.ts` |
| Réutiliser sa sélection et son refus HTTP : preset | `docs/concepts/02-server/20-http/30-routines/20-preset.ts` |
| Réutiliser une séquence de steps : process | `docs/concepts/02-server/20-http/30-routines/30-process.ts` |
| Appliquer des process avant chaque route d'une famille : preflight | `docs/concepts/02-server/20-http/30-routines/40-preflight.ts` |
| Assembler Hub, routes et connecteur | `docs/concepts/02-server/20-http/10-init.ts` |
| Distinguer réponses des steps et réponses des hooks | `docs/concepts/02-server/20-http/70-predicted-responses.ts` |
| Générer OpenAPI | `docs/concepts/02-server/20-http/50-open-api.ts` |

Pour les hooks, bodies, flux ou plugins non couverts ici, partir de `docs/API/030-http/10-hub/index.llms.md`, `docs/API/030-http/20-route/index.llms.md` ou du domaine pertinent dans le sommaire API. Pour modifier une responsabilité métier, lire `docs/concepts/05-type-driven-design/01-architecture/10-boundaries.md`.

Vérifier le typage, l'enregistrement de la route, les refus d'entrées et les réponses statut/information/body. Un refus doit empêcher les étapes qui nécessitent son résultat positif.

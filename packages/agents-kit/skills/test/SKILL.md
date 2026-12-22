---
name: duplojs-test
description: "Tester les résultats et types DuploJS, les I/O serveur et les parcours E2E."
---

# Tester avec DuploJS

## Trouver les concepts

La documentation de `@duplojs/agents-kit` fait autorité. Les chemins `docs/` ci-dessous partent du package installé, même si ce skill est copié. Le setup indique son routeur dans `AGENTS.md` ou `CLAUDE.md`. À défaut :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

Lire uniquement les ressources correspondant à la tâche. Pour un sujet absent du tableau, chercher dans `docs/concepts.llms.md` ou `docs/API.llms.md`, puis ouvrir la page choisie.

## Vérifier le contrat

Lire la signature et conserver les résultats possibles de la fonction jusqu'à leur sélection. Reprendre le runner et l'organisation du projet ; les exemples Vitest montrent les mécanismes propres à DuploJS.

| Garantie à vérifier | Ressource à lire |
| --- | --- |
| Branche Either attendue, valeur et type inféré | `docs/concepts/04-tests/01-unit/10-either.ts` |
| Nouvelle issue du contrat ou sélecteur exhaustif | `docs/concepts/04-tests/01-unit/30-exhaustive-results.ts` |
| Isoler une capacité serveur | `docs/concepts/04-tests/01-unit/20-server-mocking.ts` |
| Arguments des appels I/O et propagation d'une cause d'erreur | `docs/concepts/04-tests/01-unit/40-server-results.ts` |
| Initialiser un parcours E2E | `docs/concepts/04-tests/02-e2e/10-init.ts` |
| Créer/modifier pages et composants | `docs/concepts/04-tests/02-e2e/20-architecture.ts` |
| Écrire actions et assertions E2E | `docs/concepts/04-tests/02-e2e/30-testing.ts` |

Préparer les données avec les API DuploJS ; conserver assertions et spies du runner. Lire l'exemple avant d'écrire le test, puis exécuter le contrôle TypeScript et les tests runtime concernés : ils vérifient des garanties différentes.

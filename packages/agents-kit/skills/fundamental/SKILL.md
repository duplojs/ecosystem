---
name: duplojs-fundamental
description: "Écrire du TypeScript fonctionnel avec les API et types DuploJS."
---

# Fondamentaux DuploJS

## Trouver les concepts

La documentation de `@duplojs/agents-kit` fait autorité. Les chemins `docs/` ci-dessous partent du package installé, même si ce skill est copié. Le setup indique son routeur dans `AGENTS.md` ou `CLAUDE.md`. À défaut :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

Lire uniquement les ressources correspondant à la tâche. Pour un sujet absent du tableau, chercher dans `docs/concepts.llms.md` ou `docs/API.llms.md`, puis ouvrir la page choisie.

## Appliquer les fondamentaux

Lire les contrats et appelants concernés, puis les conventions ci-dessous avant d'écrire du TypeScript. Intégrer le changement dans le module responsable et vérifier les garanties conservées.

| Besoin | Ressource à lire avant l'implémentation |
| --- | --- |
| Toute écriture TypeScript : imports, inférence, immutabilité, API DuploJS | `docs/concepts/01-fundamental/09-code-practices/90-conventions.ts` |
| Composer des transformations | `docs/concepts/01-fundamental/02-currying/01-use.ts` |
| Composer dans une callback | `docs/concepts/01-fundamental/02-currying/20-inner-pipe.ts` |
| Attendre des étapes asynchrones | `docs/concepts/01-fundamental/02-currying/30-async-pipe.ts` |
| Combiner des données indépendantes | `docs/concepts/01-fundamental/09-code-practices/80-independent-inputs.ts` |
| Parcourir une collection | `docs/concepts/01-fundamental/09-code-practices/30-for-loops.ts` |
| Répéter jusqu’à une condition | `docs/concepts/01-fundamental/09-code-practices/40-while-loops.ts` |
| Valider une entrée externe | `docs/concepts/01-fundamental/09-code-practices/20-external-inputs.ts` |
| Déclarer une constante sûre | `docs/concepts/01-fundamental/09-code-practices/60-safe-declarations.ts` |
| Convertir une garantie avec cast/infer | `docs/concepts/01-fundamental/01-constraint/30-cast.ts` |
| Exploiter les accès garantis d'un tableau | `docs/concepts/01-fundamental/09-code-practices/70-guaranteed-access.ts` |
| Sélectionner des états, propager des refus ou composer des Either | `docs/concepts/01-fundamental/09-code-practices/50-result-handling.ts` |
| Adapter une API qui lève, ou employer throw/OrThrow | `docs/concepts/01-fundamental/03-either/50-external-results.ts` |
| Initialiser une constante selon plusieurs branches | `docs/concepts/01-fundamental/09-code-practices/10-conditional-assignment.ts` |

Exécuter le typage et les vérifications du projet sur les garanties et comportements modifiés.

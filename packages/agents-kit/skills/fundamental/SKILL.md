---
name: duplojs-fundamental
description: "Écrire du TypeScript fonctionnel avec les API et types DuploJS."
---

# Fondamentaux DuploJS

## Trouver les concepts

Appliquer la démarche du skill et lire les ressources indiquées lorsque leur condition est rencontrée. Pour rechercher un concept ou un mécanisme non couvert, consulter `docs/concepts.llms.md` du package `@duplojs/agents-kit`.

Le setup indique ce chemin dans `AGENTS.md` ou `CLAUDE.md`, relativement à leur dossier. Les chemins `docs/` partent du package installé, même avec `--copy`. Les références du skill partent de son dossier ; les liens d'un document se résolvent depuis ce document.

Si le chemin du routeur manque, le retrouver depuis le projet consommateur :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

## Références

| Besoin | Ressource à lire avant l'implémentation |
| --- | --- |
| Toute écriture TypeScript : imports, inférence, immutabilité, API DuploJS | `docs/concepts/01-fundamental/09-code-practices/90-conventions.ts` |
| Composer des transformations | `docs/concepts/01-fundamental/02-currying/01-use.ts` |
| Composer dans une callback | `docs/concepts/01-fundamental/02-currying/20-inner-pipe.ts` |
| Attendre des étapes asynchrones | `docs/concepts/01-fundamental/02-currying/30-async-pipe.ts` |
| Combiner des données indépendantes | `docs/concepts/01-fundamental/09-code-practices/80-independent-inputs.ts` |
| Transformer ou filtrer un itérable synchrone ou asynchrone | `docs/API/010-lang/10-generator/index.llms.md`, puis la page de l'opération choisie |
| Accumuler ou parcourir un tableau, un itérateur ou une génératrice | `docs/concepts/01-fundamental/09-code-practices/30-for-loops.ts` |
| Répéter jusqu’à une condition | `docs/concepts/01-fundamental/09-code-practices/40-while-loops.ts` |
| Valider une entrée externe | `docs/concepts/01-fundamental/09-code-practices/20-external-inputs.ts` |
| Déclarer une constante sûre | `docs/concepts/01-fundamental/09-code-practices/60-safe-declarations.ts` |
| Convertir une garantie avec cast/infer | `docs/concepts/01-fundamental/01-constraint/30-cast.ts` |
| Exploiter les accès garantis d'un tableau | `docs/concepts/01-fundamental/09-code-practices/70-guaranteed-access.ts` |
| Sélectionner des états, propager des refus ou composer des Either | `docs/concepts/01-fundamental/09-code-practices/50-result-handling.ts` |
| Adapter une API qui lève, ou employer throw/OrThrow | `docs/concepts/01-fundamental/03-either/50-external-results.ts` |
| Initialiser une constante selon plusieurs branches | `docs/concepts/01-fundamental/09-code-practices/10-conditional-assignment.ts` |

## Appliquer les fondamentaux

Lire les contrats et appelants concernés, puis les conventions indiquées dans le tableau avant d'écrire du TypeScript. Intégrer le changement dans le module responsable et vérifier les garanties conservées.

**Manipuler les itérables avec DuploJS.** `DGenerator` transforme, filtre et réduit les itérables, qu'ils proviennent de tableaux, d'itérateurs ou de génératrices. Ses variantes asynchrones acceptent des sources synchrones ou asynchrones : un tableau peut alimenter directement une transformation produisant une génératrice asynchrone. Choisir `DArray` ou `DGenerator` selon l'opération, la callback et le résultat attendu ; conserver un traitement progressif lorsqu'un flux est demandé. Un contrat `Generator` ou `AsyncGenerator` ne justifie pas une boucle `for…of` ou `for await…of` avec `yield`, ni une conversion en tableau pour employer les méthodes natives.

Exécuter le typage et les vérifications du projet sur les garanties et comportements modifiés.

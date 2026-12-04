---
name: api-documentation
description: "Créer ou maintenir la documentation API humaine DuploJS dans docs/, ses exemples TypeScript, ses sommaires et sa navigation. Pour la JSDoc et la documentation destinée aux agents, utiliser leurs skills dédiés."
---

# Documentation API DuploJS

Les chemins partent de la racine du monorepo. Ce skill concerne la documentation humaine, pas AgentKit ni la JSDoc.

## Sources et périmètre

- Déterminer la langue, la majeure documentaire `vN`, le package et le domaine depuis la demande et les pages existantes. Par défaut, rédiger en français. Ne pas déduire la majeure de la version npm courante. Si plusieurs versions sont possibles, résoudre l'ambiguïté.
- La documentation API AgentKit définit le périmètre : suivre `packages/agents-kit/docs/API.llms.md` vers le domaine, ou les `index.md` sous `packages/agents-kit/docs/API/` si le routeur manque. Inventorier directement ses entrées, pas les exports ni les fichiers TypeScript du package. Une API sans équivalent AgentKit n'appartient ni aux pages, ni au sommaire, ni à la navigation, sauf demande explicite.
- Pour chaque fonction, lire son entrée AgentKit et son exemple lié. Consulter les notions utiles via `packages/agents-kit/docs/concepts.llms.md`, ou les index sous `docs/concepts/` si le routeur manque. S'appuyer sur leurs usages et explications, les réutiliser si pertinents et les enrichir pour le lecteur.
- Consulter les skills pertinents sous `packages/agents-kit/skills/` et sélectionner leurs références selon les usages documentés. Pour `@duplojs/lang`, `fundamental/SKILL.md` et ses références sur la composition et les contraintes peuvent éclairer la curification, l'inférence et les garanties de type. Charger seulement les ressources utiles à la mission.
- Vérifier les exports, déclarations, comportements et types contre la version cible, notamment `docs/libs/<version>/` et les sources ou tests de cette version. Les instantanés ne contiennent que des déclarations. Ne pas utiliser les exports pour élargir le périmètre. Signaler toute incohérence avec AgentKit et ne pas inventer d'explication. Si le contrat essentiel reste invérifiable, ne pas publier la page concernée.
- Lire les consignes applicables, `.agents/importations.md` avant un exemple TypeScript et `.agents/curried-functions.md` si nécessaire. Examiner les pages, exemples et données de navigation voisins. Ne pas modifier les packages, instantanés, guides ou mécanismes génériques du site pour produire une page.

## Procédure

1. Définir les fonctions et leurs routes depuis AgentKit. Pour un domaine, comparer explicitement l'inventaire AgentKit au sommaire et à la sidebar, sans ajouter les exports non documentés. Préserver les catégories satisfaisantes.
2. Pour chaque fonction, même familière, comprendre le besoin auquel elle répond, quand l'utiliser, ses particularités, ses garanties et les connaissances nécessaires au lecteur. Vérifier ses signatures et son comportement dans la version ciblée, puis concevoir ses exemples à partir de cette compréhension. Rechercher les API et concepts associés pour les liens. Cette réflexion guide la page sans imposer de section dédiée.
3. Écrire les exemples et la page selon les modèles ci-dessous. Relire chaque page du point de vue d'un développeur qui découvre la fonction et corriger ses défauts pédagogiques avant de passer à la suivante. Écrire les sommaires et mettre à jour uniquement les données de navigation et voisins concernés. Préserver les contenus valides et le périmètre demandé.
4. Effectuer les vérifications techniques décrites en fin de skill. Corriger les défauts avant livraison et signaler les limites ou incohérences restantes.

## Rédaction

Expliquer directement et simplement, sans sacrifier l'exactitude : une notion simple appelle une explication simple, une notion complexe une progression adaptée. Écrire naturellement, avec des phrases courtes et des verbes directs. Placer l'essentiel en premier et séparer les idées. Utiliser les listes, le code inline, les liens et le gras lorsqu'ils facilitent la lecture. Évaluer le gras à l'échelle de la page. Supprimer le remplissage et adapter la longueur à la fonction.

Dans toute la prose, y compris les métadonnées et sommaires, ne pas utiliser de point-virgule, de tiret cadratin ou demi-cadratin comme ponctuation, de tilde stylistique ou de guillemets pour mettre en évidence une expression. Un deux-points convient pour introduire une liste ou séparer un identifiant de sa description, pas pour assembler artificiellement deux propositions. Ces restrictions ne concernent pas le code, les valeurs littérales ni la syntaxe des métadonnées.

Les paramètres sont une liste `- \`nomExact\` : rôle et contraintes.` Préciser les options, défauts et conséquences utiles sans répéter les paramètres communs. Pour une fonction passée en paramètre, expliquer si nécessaire ce qu'elle reçoit, retourne et comment son résultat est utilisé. Pour le retour, dire d'abord ce que la fonction retourne, puis séparer les variantes et garanties de typage utiles. Distinguer vérifications statiques et runtime.

## Modèles Markdown

Adapter les routes, les noms et la langue au contexte. Les exemples ci-dessous montrent les sections facultatives entre commentaires, à supprimer si elles ne sont pas utiles. Ne jamais laisser de section vide.

### Page de fonction

````md
---
title: "DArray.map | transformer un tableau"
description: "DArray.map transforme les éléments d'un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Array"
  link: "/fr/v1/api/lang/array/"
next:
  text: "filter"
  link: "/fr/v1/api/lang/array/filter"
---

# map

`DArray.map` transforme chaque élément d'un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/map.ts-->
```

## Syntaxe

```ts
export function map<
	GenericValue extends unknown,
>(
	value: GenericValue,
): Result<GenericValue>;
```

## Paramètres

- `value` : valeur à transformer.

## Valeur de retour

Retourne la valeur transformée.

<!-- Ajouter Points d'attention seulement si nécessaire. -->
<!-- Ajouter Exemples complémentaires seulement si nécessaire, avec un H3 par usage et un fichier inclus par exemple. -->

## Voir aussi

- [DArray.filter](/fr/v1/api/lang/array/filter) : sélectionner les éléments à transformer.
````

La signature de ce modèle illustre la mise en forme et doit être remplacée par le contrat vérifié. Omettre Paramètres pour une fonction sans paramètres. Omettre Voir aussi uniquement si aucune relation pertinente n'a été trouvée. Pour un complément, utiliser concrètement :

````md
## Exemples complémentaires

### Description précise de l’usage

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/map/usage.ts-->
```
````

### Sommaire intermédiaire

```md
---
title: "Lang | référence API"
description: "Domaines de l'API @duplojs/lang."
outline: 2
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "API"
  link: "/fr/v1/api/"
next:
  text: "Array"
  link: "/fr/v1/api/lang/array/"
---

# Lang

Présentation courte du package.

## Domaines

### [Array](/fr/v1/api/lang/array/)

Manipule les tableaux.
```

### Sommaire terminal

```md
---
title: "Array | référence API Lang"
description: "Manipuler les tableaux avec DArray."
outline: 2
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "map"
  link: "/fr/v1/api/lang/array/map"
---

# Array

Présentation courte du domaine.

## Transformer

### [map](/fr/v1/api/lang/array/map)

Transforme les éléments d'un tableau.
```

Un sommaire terminal contient chaque entrée AgentKit une seule fois, avec nom, lien et description. Si le volume le justifie, regrouper les H3 en catégories H2 intuitives, sans créer de niveau de route. Un petit domaine peut utiliser une liste. Un sommaire intermédiaire peut ajouter les imports et concepts utiles. Préserver les particularités valides du portail.

## Signatures

Par défaut, présenter les déclarations fidèlement. Une seule syntaxe documentaire se place directement sous `## Syntaxe`. Pour plusieurs formes distinctes, utiliser un H3 et un bloc par forme, avec ces intitulés exacts et cet ordre lorsqu'ils s'appliquent :

1. `### Signature curifiée avec prédicat de type`
2. `### Signature curifiée avec prédicat booléen`
3. `### Signature directe avec prédicat de type`
4. `### Signature directe avec prédicat booléen`

Pour les formes sans distinction de prédicat, utiliser `### Signature curifiée` et `### Signature directe`. Ne pas ajouter de forme inexistante. Par exemple :

````md
## Syntaxe

### Signature curifiée

```ts
export function example<
	GenericValue extends string,
>(
	value: GenericValue,
): (
	input: string,
) => string;
```

### Signature directe

```ts
export function example<
	GenericValue extends string,
>(
	input: string,
	value: GenericValue,
): string;
```
````

Cet exemple illustre seulement la présentation. Remplacer les signatures par celles de l'API documentée.

Développer les génériques, contraintes `extends`, paramètres, callbacks et retours sur plusieurs lignes avec tabulations et virgules finales, selon les sources. Conserver `const`, `readonly`, paramètres facultatifs, prédicats et portée des génériques. Après les signatures, ajouter `### Type auxiliaire` ou `### Types auxiliaires` uniquement si leur définition aide à comprendre l'API. Préférer un type nommé à un calcul interne développé.

Une représentation synthétique peut regrouper des déclarations équivalentes ou abstraire un calcul interne si cela améliore la lecture. La signaler comme synthétique et expliquer les conditions ou garanties omises. Ne pas inventer de forme d'appel ni masquer une contrainte ou une différence d'inférence importante. Ne pas la présenter comme la déclaration source exacte.

## Exemples et liens

- Concevoir chaque exemple comme une démonstration de ce que la fonction apporte : choisir des données, opérations et résultats qui éclairent ses usages et particularités. Adapter la richesse à chaque fonction, sans recopier mécaniquement les exemples de fonctions proches ni rechercher une diversité artificielle.
- Un scénario simple peut suffire. Plusieurs scénarios courts peuvent illustrer des comportements ou usages complémentaires, directement ou en composition selon leur intérêt. Répartir un exemple trop chargé en scénarios ou exemples complémentaires cohérents. Choisir des données qui rendent visibles les garanties de typage utiles et montrer les résultats concrets lorsque cela facilite la compréhension.
- Présenter le code pour un lecteur : choisir des noms explicites, aérer et séparer les scénarios, adapter la disposition des arguments et l'indentation à la complexité. Rendre la succession des opérations d'un `pipe` immédiatement lisible. Ne pas comprimer le code pour économiser des lignes ni fragmenter inutilement une expression simple.
- Placer un exemple unique dans `docs/examples/<version>/api/<package>/<domaine>/<fonction>.ts`. Pour plusieurs fichiers, utiliser `<fonction>/index.ts` pour le principal et `<fonction>/<usage>.ts` pour les compléments. Inclure chaque fichier entier avec `ts twoslash` et `<!--@include: @/examples/... -->` sans espace avant `-->`, ni région ou plage inventée.
- Utiliser les alias réellement configurés `@duplojs-vN/...`, le sous-export public et le namespace long. Le plugin affiche le nom public sans version. Imports sur une ligne. Tous les commentaires, textes créés pour l'exemple et noms locaux sont en anglais, car les fichiers sont partagés entre traductions.
- Utiliser des requêtes Twoslash `//    ^?` ciblées pour les garanties, discriminations ou inférences utiles, pas pour chaque variable. Elles montrent un type et ne remplacent pas les commentaires de résultats runtime, ni inversement. Les placer directement sous la déclaration lorsqu'elles peuvent cibler la variable ; une expression `void` reste utile si la disposition, notamment multiligne, le demande. Les lignes vides servent à la lisibilité. Vérifier visuellement le rendu lorsque possible. Les erreurs intentionnelles utilisent `@ts-expect-error` et le code correspondant dans `@errors`, à vérifier dans le pipeline réel.
- Rechercher les fonctions complémentaires, alternatives, moyens d'exploiter le résultat et concepts associés dans AgentKit. Les lier dans le texte ou `Voir aussi`, chaque lien accompagné d'une courte relation. Une à trois références pertinentes suffisent généralement, sans quota.
- Les routes définitives d'API présentes dans AgentKit peuvent être liées avant la création de leurs pages, y compris dans les sommaires et `Voir aussi`. Ne pas créer de pages vides. Vérifier les liens externes officiels et les ancres réellement utilisées.

## Routes, métadonnées et navigation

Les pages suivent `docs/<langue>/<version>/api/<package>/<domaines>/<fonction>.md` et leurs exemples le chemin homologue sous `docs/examples/<version>/`. Préserver la casse et les routes existantes. Avec `cleanUrls`, employer des liens absolus sans `.md` et une barre finale pour les index.

Consulter `docs/.vitepress/config.ts`, `navigation/versions.ts` et `locales/<langue>/` avant intégration. Aligner la sidebar sur l'ordre du sommaire aplati, même entre catégories. `title` et `description` sont autonomes. Les fonctions utilisent `pageClass: docs-layout-api` et généralement `outline: [2, 3]`, les sommaires `docs-layout-api-index`, `outline: 2` pour les catégories et `lastUpdated: false` selon les usages existants. Préserver les exceptions valides.

Le portail garde ses réglages particuliers. Pour les autres sommaires, `prev` pointe vers le parent et `next` vers le premier enfant prévu, ou vers le parent en l'absence d'enfant. Pour un sommaire terminal, la première API a le sommaire en `prev`, les API consécutives se désignent réciproquement, et la dernière revient au sommaire en `next`. Une API seule pointe vers le sommaire aux deux bornes. À l'insertion, mettre à jour les deux voisins et le premier enfant si nécessaire. Ne pas enchaîner des domaines sans parcours éditorial explicite.

## Relecture et validation

Avant la fonction suivante, relire chaque page dans l'ordre d'un développeur qui la découvre puis en lecture rapide. Vérifier que les exemples sont pertinents et lisibles, que les explications sont simples et progressives, et que les connaissances utiles sont couvertes. Examiner aussi les signatures, paramètres, retour, compléments et liens. Réécrire ce qui demande un effort inutile ou laisse une question utile sans réponse, même si la page est techniquement valide.

Vérifier ensuite AgentKit et la version cible, les modèles, métadonnées, liens, ordre de navigation, langue anglaise des exemples et affichage Twoslash. Comparer explicitement chaque entrée du sommaire et de la sidebar à l'inventaire AgentKit. Un build réussi ne valide pas les liens (`ignoreDeadLinks`).

Depuis la racine, vérifier les scripts du workspace puis lancer les contrôles adaptés au lot, notamment `pnpm --filter docs test:types`, `pnpm --filter docs exec vue-tsc -p tsconfig.app.json --noEmit`, `pnpm --filter docs exec vue-tsc -p tsconfig.config.json --noEmit`, `pnpm --filter docs test:lint` et un build documentaire. Le premier typecheck seul ne vérifie pas nécessairement les projets référencés. Vérifier les exemples inclus et diagnostics intentionnels. Le build peut supprimer et régénérer le cache Twoslash suivi par Git : préserver les changements préexistants, éviter les builds répétés et signaler toute limite. Ne pas régénérer les instantanés. Contrôler `git diff --check` et les fichiers modifiés, puis rapporter les validations réellement exécutées et leurs éventuels échecs.

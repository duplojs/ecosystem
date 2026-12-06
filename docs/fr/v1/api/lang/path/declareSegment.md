---
title: "DPath.declareSegment | déclarer un segment connu"
description: "DPath.declareSegment déclare un littéral valide comme segment unique."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "declareAbsolutePath"
  link: "/fr/v1/api/lang/path/declareAbsolutePath"
next:
  text: "normalize"
  link: "/fr/v1/api/lang/path/normalize"
---

# declareSegment

`DPath.declareSegment` déclare un littéral valide comme segment unique.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/path/declareSegment.ts-->
```

## Syntaxe

```ts
export function declareSegment<
	const GenericValue extends string,
>(
	value: GenericValue & RequireLiteralSegmentPath<GenericValue>,
): GenericValue & Segment & Path;
```

## Paramètres

- `value` : chaîne littérale dont TypeScript peut vérifier la représentation. `"src/index.ts"` est refusé.

## Valeur de retour

Retourne la chaîne inchangée, en conservant son type littéral et les contraintes `Segment` et `Path`. Cela permet de la passer aux fonctions qui exigent ces garanties.

## Points d’attention

La vérification est statique : cette fonction ne normalise pas la chaîne et ne la valide pas à l’exécution. Une `string` dont la valeur n’est pas connue de TypeScript ne suffit pas. Pour une entrée runtime, utilisez [`DPath.createSegment`](/fr/v1/api/lang/path/createSegment).

## Voir aussi

- [DPath.createSegment](/fr/v1/api/lang/path/createSegment) : normaliser et valider une entrée runtime.

---
title: "DPath.declareAbsolutePath | déclarer un chemin absolu connu"
description: "DPath.declareAbsolutePath déclare un littéral valide comme chemin absolu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "declarePath"
  link: "/fr/v1/api/lang/path/declarePath"
next:
  text: "declareSegment"
  link: "/fr/v1/api/lang/path/declareSegment"
---

# declareAbsolutePath

`DPath.declareAbsolutePath` déclare un littéral valide comme chemin absolu.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/path/declareAbsolutePath.ts-->
```

## Syntaxe

```ts
export function declareAbsolutePath<
	const GenericValue extends string,
>(
	value: GenericValue & RequireLiteralAbsolutePath<GenericValue>,
): GenericValue & Absolute & Path;
```

## Paramètres

- `value` : chaîne littérale dont TypeScript peut vérifier la représentation. `"src/index.ts"` est refusé.

## Valeur de retour

Retourne la chaîne inchangée, en conservant son type littéral et les contraintes `Absolute` et `Path`. Cela permet de la passer aux fonctions qui exigent ces garanties.

## Points d’attention

La vérification est statique : cette fonction ne normalise pas la chaîne et ne la valide pas à l’exécution. Une `string` dont la valeur n’est pas connue de TypeScript ne suffit pas. Pour une entrée runtime, utilisez [`DPath.createAbsolute`](/fr/v1/api/lang/path/createAbsolute).

## Voir aussi

- [DPath.createAbsolute](/fr/v1/api/lang/path/createAbsolute) : normaliser et valider une entrée runtime.

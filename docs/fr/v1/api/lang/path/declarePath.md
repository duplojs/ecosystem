---
title: "DPath.declarePath | déclarer un chemin connu"
description: "DPath.declarePath déclare un littéral valide comme chemin relatif ou absolu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Path"
  link: "/fr/v1/api/lang/path/"
next:
  text: "declareAbsolutePath"
  link: "/fr/v1/api/lang/path/declareAbsolutePath"
---

# declarePath

`DPath.declarePath` déclare un littéral valide comme chemin relatif ou absolu.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/path/declarePath.ts-->
```

## Syntaxe

```ts
export function declarePath<
	const GenericValue extends string,
>(
	value: GenericValue & RequireLiteralPath<GenericValue>,
): GenericValue & Path;
```

## Paramètres

- `value` : chaîne littérale dont TypeScript peut vérifier la représentation. `"src//index.ts"` est refusé.

## Valeur de retour

Retourne la chaîne inchangée, en conservant son type littéral et les contraintes `Path`. Cela permet de la passer aux fonctions qui exigent ces garanties.

## Points d’attention

La vérification est statique : cette fonction ne normalise pas la chaîne et ne la valide pas à l’exécution. Une `string` dont la valeur n’est pas connue de TypeScript ne suffit pas. Pour une entrée runtime, utilisez [`DPath.create`](/fr/v1/api/lang/path/create).

## Voir aussi

- [DPath.create](/fr/v1/api/lang/path/create) : normaliser et valider une entrée runtime.

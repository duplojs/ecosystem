---
title: "DArray.from | construire un tableau depuis une source"
description: "DArray.from convertit une source itérable, de type tableau ou asynchrone en tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "sort"
  link: "/fr/v1/api/lang/array/sort"
next:
  text: "coalescing"
  link: "/fr/v1/api/lang/array/coalescing"
---

# from

`DArray.from` rassemble les éléments d’une source dans un nouveau tableau. Elle accepte une source itérable, une source de type tableau avec une longueur et des propriétés indexées, ou une source itérable asynchrone.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/from.ts-->
```

## Syntaxe

```ts
export function from<
	const GenericEnumerable extends Enumerable,
>(
	input: GenericEnumerable,
): FromOutput<GenericEnumerable>;
```

`Enumerable` désigne `ArrayLike<unknown> | Iterable<unknown> | AsyncIterable<unknown>`. `FromOutput` déduit le type des éléments et retourne une promesse pour une source asynchrone.

## Paramètres

- `input` : source dont les éléments sont à rassembler. Une source synchrone est parcourue comme avec `Array.from`. Une source itérable asynchrone est consommée jusqu’à sa fin.

## Valeur de retour

Retourne un nouveau tableau typé en lecture seule pour une source synchrone, ou une promesse de ce tableau pour une source itérable asynchrone. Les éléments apparaissent dans l’ordre de parcours de la source. Pour un objet qui est à la fois itérable synchrone et asynchrone, le parcours asynchrone est utilisé.

Le type des éléments est déduit de la source. La forme exacte d’un tuple et ses contraintes de longueur ne sont pas conservées. La copie est superficielle.

## Voir aussi

- [DArray.coalescing](/fr/v1/api/lang/array/coalescing) : accepter une valeur unique ou un tableau sans parcourir la valeur.
- [DArray.map](/fr/v1/api/lang/array/map) : transformer les éléments du tableau obtenu.

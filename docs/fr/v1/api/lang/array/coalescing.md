---
title: "DArray.coalescing | normaliser une valeur en tableau"
description: "DArray.coalescing place une valeur dans un tableau ou conserve le tableau fourni."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "from"
  link: "/fr/v1/api/lang/array/from"
next:
  text: "Array"
  link: "/fr/v1/api/lang/array/"
---

# coalescing

`DArray.coalescing` permet de traiter de la même façon une valeur unique et un tableau de valeurs. Une valeur unique devient un tableau à un élément. Un tableau est retourné tel quel, sans être enveloppé dans un autre tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/coalescing.ts-->
```

## Syntaxe

```ts
export function coalescing<
	GenericValue extends DCommon.AnyValue,
>(
	value: GenericValue,
): Coalescing<GenericValue>;
```

### Type auxiliaire

```ts
export type Coalescing<
	GenericValue extends unknown,
> = GenericValue extends readonly any[]
	? GenericValue
	: readonly [GenericValue];
```

## Paramètres

- `value` : valeur unique ou tableau à normaliser. Les valeurs `null` et `undefined` sont acceptées et deviennent chacune un élément du tableau.

## Valeur de retour

Retourne le tableau fourni, avec la même référence, ou un nouveau tableau contenant la valeur unique. Pour une valeur unique, le type est un tuple en lecture seule à un élément. Pour un tableau, son type est conservé, y compris sa forme de tuple et ses contraintes.

La détection repose sur `instanceof Array`. Une valeur itérable qui n’est pas un tableau est donc placée comme un seul élément, sans être parcourue.

## Voir aussi

- [DArray.from](/fr/v1/api/lang/array/from) : construire un tableau à partir des éléments d’une source.
- [DArray.flat](/fr/v1/api/lang/array/flat) : aplatir des tableaux imbriqués.

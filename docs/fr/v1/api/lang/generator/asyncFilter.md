---
title: "DGenerator.asyncFilter | sélectionner des valeurs asynchrones"
description: "DGenerator.asyncFilter sélectionne les valeurs d’un itérable synchrone ou asynchrone."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "filter"
  link: "/fr/v1/api/lang/generator/filter"
next:
  text: "concat"
  link: "/fr/v1/api/lang/generator/concat"
---

# asyncFilter

`DGenerator.asyncFilter` sélectionne les valeurs d’un itérable synchrone ou asynchrone.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncFilter.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function asyncFilter<
	const GenericItem extends unknown,
	const GenericOutput extends GenericItem,
>(
	predicate: (
		item: GenericItem,
		params: AsyncFilterParams,
	) => item is GenericOutput,
): (
	iterator: Iterable<GenericItem> | AsyncIterable<GenericItem>,
) => AsyncGenerator<GenericOutput, unknown, unknown>;
```

### Signature curifiée avec prédicat booléen

```ts
export function asyncFilter<
	const GenericItem extends unknown,
>(
	predicate: (
		item: GenericItem,
		params: AsyncFilterParams,
	) => boolean,
): (
	iterator: Iterable<GenericItem> | AsyncIterable<GenericItem>,
) => AsyncGenerator<GenericItem, unknown, unknown>;
```

### Signature directe avec prédicat de type

```ts
export function asyncFilter<
	const GenericItem extends unknown,
	const GenericOutput extends GenericItem,
>(
	iterator: Iterable<GenericItem> | AsyncIterable<GenericItem>,
	predicate: (
		item: GenericItem,
		params: AsyncFilterParams,
	) => item is GenericOutput,
): AsyncGenerator<GenericOutput, unknown, unknown>;
```

### Signature directe avec prédicat booléen

```ts
export function asyncFilter<
	const GenericItem extends unknown,
>(
	iterator: Iterable<GenericItem> | AsyncIterable<GenericItem>,
	predicate: (
		item: GenericItem,
		params: AsyncFilterParams,
	) => boolean,
): AsyncGenerator<GenericItem, unknown, unknown>;
```

### Type auxiliaire

```ts
export interface AsyncFilterParams {
	index: number;
}
```

## Paramètres

- `iterator` : itérable synchrone ou asynchrone.
- `predicate` : prédicat **synchrone** qui reçoit la valeur et un objet contenant son `index` dans la source. Il retourne un booléen ou un prédicat de type.

## Valeur de retour

Retourne un générateur asynchrone qui produit progressivement les valeurs acceptées dans leur ordre d’origine. Un prédicat de type affine leur type. L’index compte aussi les valeurs rejetées. Contrairement à `asyncMap`, le prédicat ne peut pas retourner une promesse.

## Voir aussi

- [DGenerator.filter](/fr/v1/api/lang/generator/filter) : utiliser la variante synchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.

---
title: "DGenerator.asyncMap | transformer des valeurs asynchrones"
description: "DGenerator.asyncMap transforme les valeurs d’un itérable synchrone ou asynchrone."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "map"
  link: "/fr/v1/api/lang/generator/map"
next:
  text: "filter"
  link: "/fr/v1/api/lang/generator/filter"
---

# asyncMap

`DGenerator.asyncMap` transforme les valeurs d’un itérable synchrone ou asynchrone.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncMap.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function asyncMap<
	const GenericItem extends unknown,
	const GenericOutput extends unknown,
>(
	theFunction: (
		item: GenericItem,
		params: AsyncMapParams,
	) => GenericOutput,
): (
	iterator: AsyncIterable<GenericItem> | Iterable<GenericItem>,
) => AsyncGenerator<
	Awaited<GenericOutput>,
	unknown,
	unknown
>;
```

### Signature directe

```ts
export function asyncMap<
	const GenericItem extends unknown,
	const GenericOutput extends unknown,
>(
	iterator: AsyncIterable<GenericItem> | Iterable<GenericItem>,
	theFunction: (
		item: GenericItem,
		params: AsyncMapParams,
	) => GenericOutput,
): AsyncGenerator<
	Awaited<GenericOutput>,
	unknown,
	unknown
>;
```

### Type auxiliaire

```ts
export interface AsyncMapParams {
	index: number;
}
```

## Paramètres

- `iterator` : itérable synchrone ou asynchrone.
- `theFunction` : fonction synchrone ou asynchrone recevant la valeur et un objet contenant son `index` à partir de zéro.

## Valeur de retour

Retourne un générateur asynchrone. Pendant sa consommation, chaque résultat de `theFunction` est attendu avant son émission et avant le traitement de la valeur suivante. Son type produit est `Awaited<GenericOutput>`.

## Voir aussi

- [DGenerator.map](/fr/v1/api/lang/generator/map) : utiliser la variante synchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.

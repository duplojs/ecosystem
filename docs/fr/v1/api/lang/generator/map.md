---
title: "DGenerator.map | transformer les valeurs"
description: "DGenerator.map transforme chaque valeur d’un itérable synchrone."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createExternalAsyncGenerator"
  link: "/fr/v1/api/lang/generator/createExternalAsyncGenerator"
next:
  text: "asyncMap"
  link: "/fr/v1/api/lang/generator/asyncMap"
---

# map

`DGenerator.map` transforme chaque valeur d’un itérable synchrone.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/map.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function map<
	const GenericItem extends unknown,
	const GenericOutput extends unknown,
>(
	theFunction: (
		item: GenericItem,
		params: MapTheFunctionParams<GenericItem>,
	) => GenericOutput,
): (
	iterator: Iterable<GenericItem>,
) => Generator<GenericOutput, unknown, unknown>;
```

### Signature directe

```ts
export function map<
	const GenericItem extends unknown,
	const GenericOutput extends unknown,
>(
	iterator: Iterable<GenericItem>,
	theFunction: (
		item: GenericItem,
		params: MapTheFunctionParams<GenericItem>,
	) => GenericOutput,
): Generator<GenericOutput, unknown, unknown>;
```

### Type auxiliaire

```ts
export interface MapTheFunctionParams<
	GenericItem extends unknown = unknown,
> {
	index: number;
	self: Iterable<GenericItem>;
}
```

## Paramètres

- `iterator` : itérable source.
- `theFunction` : fonction appelée pour chaque valeur. Elle reçoit la valeur, puis un objet contenant son `index` à partir de zéro et l’itérable source dans `self`.

## Valeur de retour

Retourne un générateur synchrone qui produit les résultats de `theFunction` dans l’ordre de la source. La fonction est appelée progressivement pendant la consommation.

## Voir aussi

- [DGenerator.asyncMap](/fr/v1/api/lang/generator/asyncMap) : utiliser la variante asynchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.

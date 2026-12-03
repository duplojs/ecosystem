---
title: "DArray.map | référence API Array"
description: "DArray.map transforme chaque élément du tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "select"
  link: "/fr/v1/api/lang/array/select"
next:
  text: "flatMap"
  link: "/fr/v1/api/lang/array/flatMap"
---

# map

`DArray.map` transforme chaque élément du tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/map.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function map<
	GenericArray extends readonly unknown[],
	GenericOutput extends unknown,
>(
	theFunction: (
		element: GenericArray[number],
		params: MapTheFunctionParams<GenericArray>,
	) => GenericOutput,
): (
	array: GenericArray,
) => MapOutput<GenericArray, GenericOutput>;
```

### Signature directe

```ts
export function map<
	GenericArray extends readonly unknown[],
	GenericOutput extends unknown,
>(
	array: GenericArray,
	theFunction: (
		element: GenericArray[number],
		params: MapTheFunctionParams<GenericArray>,
	) => GenericOutput,
): MapOutput<GenericArray, GenericOutput>;
```

### Types auxiliaires

Le type de résultat non exporté est décrit dans la section Valeur de retour.

```ts
export interface MapTheFunctionParams<
	GenericInputArray extends readonly unknown[],
> {
	index: number;
	self: GenericInputArray;
}
```

## Paramètres

- `array` : tableau à transformer.
- `theFunction` : fonction qui transforme chaque élément. Elle reçoit l’élément courant, puis un objet contenant son `index` et le tableau d’origine dans `self`.

## Valeur de retour

Retourne un nouveau tableau `readonly` contenant les valeurs produites par `theFunction`.

Le nombre d’éléments ne change pas. Les contraintes de longueur compatibles du tableau d’origine sont donc conservées.

## Voir aussi

- [DArray.filter](/fr/v1/api/lang/array/filter) : sélectionner des éléments sans les transformer.
- [DArray.flatMap](/fr/v1/api/lang/array/flatMap) : transformer puis aplatir un niveau.

---
title: "DArray.flatMap | référence API Array"
description: "DArray.flatMap transforme chaque élément puis aplatit sur un niveau les tableaux produits."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "map"
  link: "/fr/v1/api/lang/array/map"
next:
  text: "flat"
  link: "/fr/v1/api/lang/array/flat"
---

# flatMap

`DArray.flatMap` transforme chaque élément puis aplatit sur un niveau les tableaux produits.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/flatMap.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function flatMap<
	GenericArray extends readonly unknown[],
	GenericOutput extends unknown,
>(
	theFunction: (
		element: GenericArray[number],
		params: FlatMapTheFunctionParams<GenericArray>,
	) => GenericOutput,
): (
	array: GenericArray,
) => readonly FlatArray<GenericOutput, 0>[];
```

### Signature directe

```ts
export function flatMap<
	GenericArray extends readonly unknown[],
	GenericOutput extends unknown,
>(
	array: GenericArray,
	theFunction: (
		element: GenericArray[number],
		params: FlatMapTheFunctionParams<GenericArray>,
	) => GenericOutput,
): readonly FlatArray<GenericOutput, 0>[];
```

### Types auxiliaires

```ts
export interface FlatMapTheFunctionParams<
	GenericArray extends readonly unknown[],
> {
	index: number;
	self: GenericArray;
}
```

## Paramètres

- `array` : tableau à parcourir.
- `theFunction` : fonction qui transforme chaque élément. Elle reçoit l’élément courant, puis un objet contenant son `index` et le tableau d’origine dans `self`. Elle peut retourner une valeur ou un tableau de valeurs.

## Valeur de retour

Retourne un nouveau tableau `readonly` contenant les valeurs produites par `theFunction`. Les tableaux retournés par la fonction sont aplatis sur un niveau.

Pour un élément donné, retourner un tableau vide ne produit aucune valeur. Un tableau de plusieurs valeurs permet d’en produire plusieurs.

## Voir aussi

- [DArray.map](/fr/v1/api/lang/array/map) : transformer sans aplatir.
- [DArray.select](/fr/v1/api/lang/array/select) : choisir au plus une valeur transformée par élément.
- [DArray.flat](/fr/v1/api/lang/array/flat) : aplatir un tableau déjà imbriqué.

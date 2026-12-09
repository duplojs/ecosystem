---
title: "DArray.findIndex - Référence API Array"
description: "DArray.findIndex recherche le index du premier élément qui satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "findLast"
  link: "/fr/v1/api/lang/array/findLast"
next:
  text: "findLastIndex"
  link: "/fr/v1/api/lang/array/findLastIndex"
---

# findIndex

`DArray.findIndex` recherche le index du premier élément qui satisfait un prédicat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/findIndex.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function findIndex<
	GenericArray extends readonly unknown[],
>(
	predicate: (
		element: GenericArray[number],
		params: FindIndexPredicateFunctionParams<GenericArray>,
	) => boolean,
): (
	array: GenericArray,
) => number | undefined;
```

### Signature directe

```ts
export function findIndex<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindIndexPredicateFunctionParams<GenericArray>,
	) => boolean,
): number | undefined;
```

### Type auxiliaire

```ts
export interface FindIndexPredicateFunctionParams<
	GenericArray extends readonly unknown[] = readonly unknown[],
> {
	index: number;
	self: GenericArray;
}
```

## Paramètres

- `array` : tableau à parcourir.
- `predicate` : fonction qui reçoit l’élément courant et un objet contenant son `index` et le tableau d’origine dans `self`. Elle retourne `true` si l’élément correspond.

## Valeur de retour

Retourne l’index de la première correspondance rencontrée en parcourant le tableau depuis le début, ou `undefined` si aucune ne convient.

L’index commence à `0`. Un prédicat de type ne modifie pas le type de retour, qui reste `number | undefined`.

## Voir aussi

- [DArray.findLastIndex](/fr/v1/api/lang/array/findLastIndex) : rechercher dans le sens opposé.
- [DArray.find](/fr/v1/api/lang/array/find) : obtenir l’élément correspondant.

---
title: "DArray.findLastIndex - Référence API Array"
description: "DArray.findLastIndex recherche le index du dernier élément qui satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "findIndex"
  link: "/fr/v1/api/lang/array/findIndex"
next:
  text: "indexOf"
  link: "/fr/v1/api/lang/array/indexOf"
---

# findLastIndex

`DArray.findLastIndex` recherche le index du dernier élément qui satisfait un prédicat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/findLastIndex.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function findLastIndex<
	GenericArray extends readonly unknown[],
>(
	predicate: (
		element: GenericArray[number],
		params: FindLastIndexPredicateFunctionParams<GenericArray>,
	) => boolean,
): (
	array: GenericArray,
) => number | undefined;
```

### Signature directe

```ts
export function findLastIndex<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindLastIndexPredicateFunctionParams,
	) => boolean,
): number | undefined;
```

### Type auxiliaire

```ts
export interface FindLastIndexPredicateFunctionParams<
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

Retourne l’index de la première correspondance rencontrée en parcourant le tableau depuis la fin, ou `undefined` si aucune ne convient.

L’index commence à `0`. Un prédicat de type ne modifie pas le type de retour, qui reste `number | undefined`.

## Voir aussi

- [DArray.findIndex](/fr/v1/api/lang/array/findIndex) : rechercher dans le sens opposé.
- [DArray.findLast](/fr/v1/api/lang/array/findLast) : obtenir l’élément correspondant.

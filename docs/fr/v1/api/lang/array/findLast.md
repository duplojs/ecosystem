---
title: "DArray.findLast | référence API Array"
description: "DArray.findLast recherche le dernier élément qui satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "find"
  link: "/fr/v1/api/lang/array/find"
next:
  text: "findIndex"
  link: "/fr/v1/api/lang/array/findIndex"
---

# findLast

`DArray.findLast` recherche le dernier élément qui satisfait un prédicat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/findLast.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function findLast<
	GenericArray extends readonly unknown[],
	GenericOutput extends GenericArray[number],
>(
	predicate: (
		element: GenericArray[number],
		params: FindLastPredicateFunctionParams<GenericArray>,
	) => element is GenericOutput,
): (
	array: GenericArray,
) => GenericOutput | undefined;
```

### Signature curifiée avec prédicat booléen

```ts
export function findLast<
	GenericArray extends readonly unknown[],
	GenericOutput extends GenericArray[number],
>(
	predicate: (
		element: GenericArray[number],
		params: FindLastPredicateFunctionParams<GenericArray>,
	) => boolean,
): (
	array: GenericArray,
) => GenericOutput | undefined;
```

### Signature directe avec prédicat de type

```ts
export function findLast<
	GenericArray extends readonly unknown[],
	GenericOutput extends GenericArray[number],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindLastPredicateFunctionParams<GenericArray>,
	) => element is GenericOutput,
): GenericOutput | undefined;
```

### Signature directe avec prédicat booléen

```ts
export function findLast<
	GenericArray extends readonly unknown[],
	GenericOutput extends GenericArray[number],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindLastPredicateFunctionParams<GenericArray>,
	) => boolean,
): GenericOutput | undefined;
```

### Type auxiliaire

```ts
export interface FindLastPredicateFunctionParams<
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

Retourne l’élément de la première correspondance rencontrée en parcourant le tableau depuis la fin, ou `undefined` si aucune ne convient.

Un prédicat de type affine le type de l’élément retourné. Le résultat inclut toujours `undefined`, même pour un tableau non vide.

## Voir aussi

- [DArray.find](/fr/v1/api/lang/array/find) : rechercher dans le sens opposé.
- [DArray.findLastIndex](/fr/v1/api/lang/array/findLastIndex) : obtenir l’index correspondant.

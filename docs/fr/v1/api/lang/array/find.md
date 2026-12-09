---
title: "DArray.find - Référence API Array"
description: "DArray.find recherche le premier élément qui satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "chunk"
  link: "/fr/v1/api/lang/array/chunk"
next:
  text: "findLast"
  link: "/fr/v1/api/lang/array/findLast"
---

# find

`DArray.find` recherche le premier élément qui satisfait un prédicat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/find.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function find<
	GenericArray extends readonly unknown[],
	GenericOutput extends GenericArray[number],
>(
	predicate: (
		element: GenericArray[number],
		params: FindPredicateFunctionParams<GenericArray>,
	) => element is GenericOutput,
): (
	array: GenericArray,
) => GenericOutput | undefined;
```

### Signature curifiée avec prédicat booléen

```ts
export function find<
	GenericArray extends readonly unknown[],
>(
	predicate: (
		element: GenericArray[number],
		params: FindPredicateFunctionParams<GenericArray>,
	) => boolean,
): (
	array: GenericArray,
) => GenericArray[number] | undefined;
```

### Signature directe avec prédicat de type

```ts
export function find<
	GenericArray extends readonly unknown[],
	GenericOutput extends GenericArray[number],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindPredicateFunctionParams<GenericArray>,
	) => element is GenericOutput,
): GenericOutput | undefined;
```

### Signature directe avec prédicat booléen

```ts
export function find<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindPredicateFunctionParams<GenericArray>,
	) => boolean,
): GenericArray[number] | undefined;
```

### Type auxiliaire

```ts
export interface FindPredicateFunctionParams<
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

Retourne l’élément de la première correspondance rencontrée en parcourant le tableau depuis le début, ou `undefined` si aucune ne convient.

Un prédicat de type affine le type de l’élément retourné. Le résultat inclut toujours `undefined`, même pour un tableau non vide.

## Voir aussi

- [DArray.findLast](/fr/v1/api/lang/array/findLast) : rechercher dans le sens opposé.
- [DArray.findIndex](/fr/v1/api/lang/array/findIndex) : obtenir l’index correspondant.

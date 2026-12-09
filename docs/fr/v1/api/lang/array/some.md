---
title: "DArray.some - Référence API Array"
description: "DArray.some vérifie si au moins un élément d’un tableau satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "every"
  link: "/fr/v1/api/lang/array/every"
next:
  text: "minElements"
  link: "/fr/v1/api/lang/array/minElements"
---

# some

`DArray.some` vérifie si au moins un élément d’un tableau satisfait un prédicat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/some.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function some<
	GenericArray extends readonly unknown[],
>(
	predicate: (
		element: GenericArray[number],
		params: SomePredicateFunctionParams<GenericArray>,
	) => boolean,
): (
	array: GenericArray,
) => boolean;
```

### Signature directe

```ts
export function some<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: SomePredicateFunctionParams<GenericArray>,
	) => boolean,
): boolean;
```

### Type auxiliaire

```ts
export interface SomePredicateFunctionParams<
	GenericInputArray extends readonly unknown[],
> {
	index: number;
	self: GenericInputArray;
}
```

## Paramètres

- `array` : tableau à parcourir.
- `predicate` : fonction appelée avec chaque élément et un objet contenant son `index` et le tableau d’origine `self`. Elle indique si l’élément satisfait la condition.

## Valeur de retour

Retourne `true` dès qu’un élément visité satisfait le prédicat, sinon `false`. Un tableau vide donne `false`. Le parcours s’arrête au premier succès et ignore les cases vides. Même avec un prédicat de type, le résultat ne discrimine pas le type du tableau.

## Voir aussi

- [DArray.every](/fr/v1/api/lang/array/every) : vérifier tous les éléments.
- [DArray.find](/fr/v1/api/lang/array/find) : obtenir le premier élément correspondant.

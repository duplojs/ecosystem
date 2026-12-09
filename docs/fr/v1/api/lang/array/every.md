---
title: "DArray.every - Référence API Array"
description: "DArray.every vérifie si tous les éléments d’un tableau satisfont un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "notIncludes"
  link: "/fr/v1/api/lang/array/notIncludes"
next:
  text: "some"
  link: "/fr/v1/api/lang/array/some"
---

# every

`DArray.every` vérifie si tous les éléments d’un tableau satisfont un prédicat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/every.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function every<
	GenericArray extends readonly unknown[],
>(
	predicate: (
		element: GenericArray[number],
		params: EveryPredicateFunctionParams<GenericArray>,
	) => boolean,
): (
	array: GenericArray,
) => boolean;
```

### Signature directe

```ts
export function every<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: EveryPredicateFunctionParams<GenericArray>,
	) => boolean,
): boolean;
```

### Type auxiliaire

```ts
export interface EveryPredicateFunctionParams<
	GenericArray extends readonly unknown[] = readonly unknown[],
> {
	index: number;
	self: GenericArray;
}
```

## Paramètres

- `array` : tableau à parcourir.
- `predicate` : fonction appelée avec chaque élément et un objet contenant son `index` et le tableau d’origine `self`. Elle indique si l’élément satisfait la condition.

## Valeur de retour

Retourne `true` si tous les éléments visités satisfont le prédicat, sinon `false`. Un tableau vide donne `true`. Le parcours s’arrête au premier échec et ignore les cases vides. Même avec un prédicat de type, le résultat ne discrimine pas le type du tableau.

## Voir aussi

- [DArray.some](/fr/v1/api/lang/array/some) : vérifier au moins un élément.
- [DArray.filter](/fr/v1/api/lang/array/filter) : sélectionner les éléments correspondants.

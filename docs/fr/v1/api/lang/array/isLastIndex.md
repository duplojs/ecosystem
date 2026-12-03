---
title: "DArray.isLastIndex | référence API Array"
description: "DArray.isLastIndex vérifie si un index correspond au dernier index d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "is"
  link: "/fr/v1/api/lang/array/is"
next:
  text: "includes"
  link: "/fr/v1/api/lang/array/includes"
---

# isLastIndex

`DArray.isLastIndex` vérifie si un index correspond au dernier index d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/isLastIndex.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function isLastIndex<
	GenericArray extends readonly unknown[],
>(
	index: number,
): (
	array: GenericArray,
) => boolean;
```

### Signature directe

```ts
export function isLastIndex<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	index: number,
): boolean;
```

## Paramètres

- `array` : tableau à examiner.
- `index` : index à comparer au dernier index.

## Valeur de retour

Retourne `true` si `index` vaut `array.length - 1`, sinon `false`. Pour un tableau vide, cette comparaison est vraie pour `-1`, bien qu’aucun élément n’existe. Le résultat ne discrimine pas le type de l’index.

## Voir aussi

- [DArray.last](/fr/v1/api/lang/array/last) : lire le dernier élément.

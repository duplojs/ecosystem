---
title: "DArray.indexOf - Référence API Array"
description: "DArray.indexOf recherche le index de la première occurrence d’une valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "findLastIndex"
  link: "/fr/v1/api/lang/array/findLastIndex"
next:
  text: "lastIndexOf"
  link: "/fr/v1/api/lang/array/lastIndexOf"
---

# indexOf

`DArray.indexOf` recherche le index de la première occurrence d’une valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/indexOf.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function indexOf<
	GenericArray extends readonly unknown[],
>(
	element: GenericArray[number],
): (
	array: GenericArray,
) => number | undefined;
```

### Signature directe

```ts
export function indexOf<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	element: GenericArray[number],
	fromIndex?: number,
): number | undefined;
```

## Paramètres

- `array` : tableau à parcourir.
- `element` : valeur recherchée, comparée avec l’égalité stricte `===`.
- `fromIndex` : index de départ inclus, disponible uniquement en appel direct. Par défaut, la recherche commence au début du tableau. Une valeur négative est relative à sa longueur. L’index calculé est borné entre `0` et le dernier index.

## Valeur de retour

Retourne l’index de la première correspondance rencontrée en parcourant le tableau en ordre croissant, ou `undefined` si aucune ne convient. Les index commencent à `0`.

## Voir aussi

- [DArray.lastIndexOf](/fr/v1/api/lang/array/lastIndexOf) : rechercher dans le sens opposé.
- [DArray.findIndex](/fr/v1/api/lang/array/findIndex) : rechercher un index avec un prédicat.

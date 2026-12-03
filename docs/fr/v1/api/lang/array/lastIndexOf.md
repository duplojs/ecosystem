---
title: "DArray.lastIndexOf | référence API Array"
description: "DArray.lastIndexOf recherche le index de la dernière occurrence d’une valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "indexOf"
  link: "/fr/v1/api/lang/array/indexOf"
next:
  text: "findDuplicates"
  link: "/fr/v1/api/lang/array/findDuplicates"
---

# lastIndexOf

`DArray.lastIndexOf` recherche le index de la dernière occurrence d’une valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/lastIndexOf.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function lastIndexOf<
	GenericArray extends readonly unknown[],
>(
	element: GenericArray[number],
): (
	array: GenericArray,
) => number | undefined;
```

### Signature directe

```ts
export function lastIndexOf<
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
- `fromIndex` : index de départ inclus, disponible uniquement en appel direct. Par défaut, la recherche commence à la fin du tableau. Une valeur négative est relative à sa longueur. L’index calculé est borné entre `0` et le dernier index.

## Valeur de retour

Retourne l’index de la première correspondance rencontrée en parcourant le tableau en ordre décroissant, ou `undefined` si aucune ne convient. Les index commencent à `0`.

## Voir aussi

- [DArray.indexOf](/fr/v1/api/lang/array/indexOf) : rechercher dans le sens opposé.
- [DArray.findLastIndex](/fr/v1/api/lang/array/findLastIndex) : rechercher un index avec un prédicat.

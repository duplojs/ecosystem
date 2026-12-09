---
title: "DArray.last - Référence API Array"
description: "DArray.last lit le dernier élément d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "first"
  link: "/fr/v1/api/lang/array/first"
next:
  text: "length"
  link: "/fr/v1/api/lang/array/length"
---

# last

`DArray.last` lit le dernier élément d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/last.ts-->
```

## Syntaxe

```ts
export function last<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
): Last<GenericArray>;
```

## Paramètres

- `array` : tableau à lire.

## Valeur de retour

Retourne le dernier élément, ou `undefined` si le tableau est vide.

Pour un tableau ordinaire, le type inclut `undefined`. Une longueur minimale d’au moins un élément garantit sa présence et conserve l’union des types des éléments. Pour un tuple dont le dernier élément est connu, `Last` conserve précisément le type de ce dernier élément. Si les éléments peuvent eux-mêmes valoir `undefined`, cette possibilité reste dans le type.

## Voir aussi

- [DArray.first](/fr/v1/api/lang/array/first) : lire le premier élément.
- [DArray.at](/fr/v1/api/lang/array/at) : lire un élément à un index donné.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier qu’un tableau contient au moins un élément.

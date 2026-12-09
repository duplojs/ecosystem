---
title: "DArray.at - Référence API Array"
description: "DArray.at lit un élément à un index donné."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "findDuplicates"
  link: "/fr/v1/api/lang/array/findDuplicates"
next:
  text: "first"
  link: "/fr/v1/api/lang/array/first"
---

# at

`DArray.at` lit un élément à un index donné.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/at.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function at<
	GenericArray extends readonly unknown[],
	GenericIndex extends number,
>(
	index: GenericIndex,
): (
	array: GenericArray,
) => At<GenericArray, GenericIndex>;
```

### Signature directe

```ts
export function at<
	GenericArray extends readonly unknown[],
	GenericIndex extends number,>(
	array: GenericArray,
	index: GenericIndex,
): At<GenericArray, GenericIndex>;
```

## Paramètres

- `array` : tableau à lire.
- `index` : position de l’élément. Un index négatif compte depuis la fin, avec `-1` pour le dernier élément.

## Valeur de retour

Retourne l’élément à l’index indiqué, ou `undefined` si cet index est hors limites. La fonction utilise le comportement de `Array.prototype.at`, qui tronque les index décimaux vers zéro.

Le type `At` tient compte des longueurs connues. Pour un index entier garanti, il retourne l’union des types des éléments du tableau. Pour un index connu hors limites, il retourne `undefined`. Dans les autres cas, il ajoute `undefined` à cette union. Pour un tuple, le type ne se limite donc pas nécessairement à celui de la position demandée.

Une longueur minimale peut garantir un accès, mais ne retire pas `undefined` du type des éléments eux-mêmes.

## Voir aussi

- [DArray.first](/fr/v1/api/lang/array/first) : lire le premier élément.
- [DArray.last](/fr/v1/api/lang/array/last) : lire le dernier élément.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : établir une longueur minimale.

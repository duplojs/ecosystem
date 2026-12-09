---
title: "DArray.first - Référence API Array"
description: "DArray.first lit le premier élément d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "at"
  link: "/fr/v1/api/lang/array/at"
next:
  text: "last"
  link: "/fr/v1/api/lang/array/last"
---

# first

`DArray.first` lit le premier élément d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/first.ts-->
```

## Syntaxe

```ts
export function first<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
): First<GenericArray>;
```

## Paramètres

- `array` : tableau à lire.

## Valeur de retour

Retourne le premier élément, ou `undefined` si le tableau est vide. `First<GenericArray>` utilise le même calcul que `At<GenericArray, 0>`.

Pour un tableau ordinaire, le type inclut `undefined`. Un tuple non vide ou une contrainte de longueur minimale d’au moins un élément garantit cet accès. Le type reste l’union des types des éléments, y compris `undefined` si celui-ci fait partie de leur type.

## Voir aussi

- [DArray.last](/fr/v1/api/lang/array/last) : lire le dernier élément.
- [DArray.at](/fr/v1/api/lang/array/at) : lire un élément à un index donné.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier qu’un tableau contient au moins un élément.

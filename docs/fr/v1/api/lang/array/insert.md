---
title: "DArray.insert | ajouter une valeur à la fin"
description: "DArray.insert ajoute une valeur à la fin du tableau fourni. La valeur précède le tableau dans l’appel direct."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "push"
  link: "/fr/v1/api/lang/array/push"
next:
  text: "unshift"
  link: "/fr/v1/api/lang/array/unshift"
---

# insert

`DArray.insert` ajoute une valeur à la fin du tableau fourni. À la différence de [`DArray.push`](/fr/v1/api/lang/array/push), ses arguments sont inversés, ce qui permet d’ajouter à un tableau une valeur issue d’un `pipe`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/insert.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function insert<
	const GenericValue extends unknown,
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
): (
	value: GenericValue,
) => InsertOutput<GenericArray, GenericValue>;
```

### Signature directe

```ts
export function insert<
	const GenericValue extends unknown,
	GenericArray extends readonly unknown[],
>(
	value: GenericValue,
	array: GenericArray,
): InsertOutput<GenericArray, GenericValue>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `value` : valeur à ajouter à la fin.
- `array` : tableau auquel ajouter la valeur.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les éléments de `array` puis `value`. Le type des éléments réunit leurs types. La borne minimale connue de `array` est conservée, sans préserver sa structure de tuple ni sa borne maximale.

## Points d’attention

Le tableau source n’est pas modifié. La fonction ajoute toujours à la fin. Elle ne reçoit pas d’index.

## Voir aussi

- [DArray.push](/fr/v1/api/lang/array/push) : ajouter une ou plusieurs valeurs à la fin en fournissant le tableau en premier.
- [DArray.spliceInsert](/fr/v1/api/lang/array/spliceInsert) : insérer à un index.

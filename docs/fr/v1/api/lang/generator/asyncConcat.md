---
title: "DGenerator.asyncConcat | enchaîner des itérables asynchrones"
description: "DGenerator.asyncConcat enchaîne des itérables synchrones ou asynchrones."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "concat"
  link: "/fr/v1/api/lang/generator/concat"
next:
  text: "flat"
  link: "/fr/v1/api/lang/generator/flat"
---

# asyncConcat

`DGenerator.asyncConcat` enchaîne des itérables synchrones ou asynchrones.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncConcat.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function asyncConcat<
	const GenericItemFrom extends unknown,
	const GenericItem extends unknown,
>(
	items: AsyncIterable<GenericItem> | Iterable<GenericItem>,
): (
	iterator: AsyncIterable<GenericItemFrom> | Iterable<GenericItemFrom>,
) => AsyncGenerator<GenericItem | GenericItemFrom, unknown, unknown>;
```

### Signature directe

```ts
export function asyncConcat<
	const GenericItemFrom extends unknown,
	const GenericItem extends unknown,
>(
	iterator: AsyncIterable<GenericItemFrom> | Iterable<GenericItemFrom>,
	items: AsyncIterable<GenericItem> | Iterable<GenericItem>,
	...itemsRest: (AsyncIterable<GenericItem> | Iterable<GenericItem>)[]
): AsyncGenerator<GenericItem | GenericItemFrom, unknown, unknown>;
```

## Paramètres

- `iterator` : premier itérable synchrone ou asynchrone.
- `items` : itérable ajouté après le premier.
- `itemsRest` : autres itérables ajoutés dans l’ordre, dans la forme directe.

## Valeur de retour

Retourne un générateur asynchrone produisant les valeurs de chaque source dans l’ordre. Chaque source est consommée jusqu’à sa fin avant la suivante. Le type produit réunit les types des valeurs des sources. La forme curifiée ajoute un seul itérable.

## Voir aussi

- [DGenerator.concat](/fr/v1/api/lang/generator/concat) : utiliser la variante synchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.

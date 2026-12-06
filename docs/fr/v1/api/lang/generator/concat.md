---
title: "DGenerator.concat | enchaîner des itérables"
description: "DGenerator.concat enchaîne les valeurs de plusieurs itérables synchrones."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncFilter"
  link: "/fr/v1/api/lang/generator/asyncFilter"
next:
  text: "asyncConcat"
  link: "/fr/v1/api/lang/generator/asyncConcat"
---

# concat

`DGenerator.concat` enchaîne les valeurs de plusieurs itérables synchrones.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/concat.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function concat<
	const GenericItemFrom extends unknown,
	const GenericItem extends unknown,
>(
	items: Iterable<GenericItem>,
): (
	iterator: Iterable<GenericItemFrom>,
) => Generator<GenericItem | GenericItemFrom, unknown, unknown>;
```

### Signature directe

```ts
export function concat<
	const GenericItemFrom extends unknown,
	const GenericItem extends unknown,
>(
	iterator: Iterable<GenericItemFrom>,
	items: Iterable<GenericItem>,
	...itemsRest: Iterable<GenericItem>[]
): Generator<GenericItem | GenericItemFrom, unknown, unknown>;
```

## Paramètres

- `iterator` : premier itérable.
- `items` : itérable ajouté après le premier.
- `itemsRest` : autres itérables ajoutés dans l’ordre, dans la forme directe.

## Valeur de retour

Retourne un générateur synchrone produisant les valeurs de chaque source dans l’ordre. Une source est consommée jusqu’à sa fin avant la suivante. Le type produit réunit les types des valeurs des sources. La forme curifiée ajoute un seul itérable.

## Voir aussi

- [DGenerator.asyncConcat](/fr/v1/api/lang/generator/asyncConcat) : utiliser la variante asynchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.

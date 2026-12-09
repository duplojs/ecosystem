---
title: "DContainer.createCell | conserver une valeur remplaçable"
description: "DContainer.createCell permet de conserver une valeur remplaçable."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Container"
  link: "/fr/v1/api/lang/container/"
next:
  text: "createMap"
  link: "/fr/v1/api/lang/container/createMap"
---

# createCell

`DContainer.createCell` conserve une valeur derrière une référence stable. Une partie du programme peut remplacer cette valeur tandis que les autres la lisent via la même cellule. C’est utile pour partager un état qui évolue entre plusieurs fonctions.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createCell/index.ts-->
```

## Syntaxe

```ts
export function createCell<
	GenericValue extends unknown = unknown,
>(): Cell<GenericValue | undefined>;

export function createCell<
	GenericValue extends unknown = unknown,
>(
	value: GenericValue,
): Cell<GenericValue>;
```

## Paramètres

- `value` : valeur initiale facultative. Sans argument, la cellule contient `undefined`.

## Valeur de retour

Retourne une `Cell` mutable. `value` donne accès à la valeur actuelle et `set(value)` la remplace sans retourner de résultat. La propriété `value` est en lecture seule dans TypeScript : utilisez `set` pour la modifier.

Le type est inféré à partir de la valeur initiale. Un générique explicite permet de définir les valeurs acceptées. Sans argument, `undefined` s’ajoute au type indiqué. Une cellule mutable ne peut pas être élargie à un type de valeur plus large, car cela autoriserait des écritures incompatibles.

## Vue en lecture seule

`ReadonlyCell<T>` expose uniquement `value`. Cette vue ne copie pas la cellule et observe les remplacements effectués par son propriétaire.

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createCell/readonly.ts-->
```

## Voir aussi

- [DContainer.createMap](/fr/v1/api/lang/container/createMap) : associer plusieurs clés à leurs valeurs.

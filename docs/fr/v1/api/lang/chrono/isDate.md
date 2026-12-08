---
title: "DChrono.isDate | reconnaît une date Chrono"
description: "DChrono.isDate reconnaît une date Chrono."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "yesterday"
  link: "/fr/v1/api/lang/chrono/yesterday"
next:
  text: "isTime"
  link: "/fr/v1/api/lang/chrono/isTime"
---

# isDate

`DChrono.isDate` reconnaît une instance de `TheDate`, qui représente un instant. Ce prédicat permet de sélectionner les dates dans une collection de valeurs hétérogènes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/isDate.ts-->
```

## Syntaxe

```ts
export function isDate(
	value: unknown,
): value is TheDate;
```

## Paramètres

- `value` : valeur à examiner.

## Valeur de retour

Retourne `true` si `value` est une instance de `TheDate`, sinon `false`. Dans la branche positive, TypeScript réduit le type de `value` à `TheDate`. Une `Date` native seule ne satisfait pas ce test.

## Voir aussi

- [DChrono.isTime](/fr/v1/api/lang/chrono/isTime) : reconnaître une durée.
- [DChrono.toTimestamp](/fr/v1/api/lang/chrono/toTimestamp) : obtenir le timestamp d’une date.

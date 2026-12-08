---
title: "DChrono.isTime | reconnaît une durée Chrono"
description: "DChrono.isTime reconnaît une durée Chrono."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isDate"
  link: "/fr/v1/api/lang/chrono/isDate"
next:
  text: "serialize"
  link: "/fr/v1/api/lang/chrono/serialize"
---

# isTime

`DChrono.isTime` reconnaît une instance de `TheTime`, qui représente une durée. Ce prédicat permet de sélectionner les durées dans une collection de valeurs hétérogènes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/isTime.ts-->
```

## Syntaxe

```ts
export function isTime(
	value: unknown,
): value is TheTime;
```

## Paramètres

- `value` : valeur à examiner.

## Valeur de retour

Retourne `true` si `value` est une instance de `TheTime`, sinon `false`. Dans la branche positive, TypeScript réduit le type de `value` à `TheTime`. Un nombre de millisecondes seul ne satisfait pas ce test.

## Voir aussi

- [DChrono.isDate](/fr/v1/api/lang/chrono/isDate) : reconnaître une date.
- [DChrono.toTimeValue](/fr/v1/api/lang/chrono/toTimeValue) : obtenir la valeur en millisecondes d’une durée.

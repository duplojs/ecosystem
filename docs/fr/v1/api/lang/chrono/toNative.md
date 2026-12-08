---
title: "DChrono.toNative | référence API Chrono"
description: "DChrono.toNative convertit une valeur Chrono vers une représentation JavaScript native."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toTimeValue"
  link: "/fr/v1/api/lang/chrono/toTimeValue"
next:
  text: "toDateISOString"
  link: "/fr/v1/api/lang/chrono/toDateISOString"
---

# toNative

`DChrono.toNative` convertit une valeur Chrono vers une représentation JavaScript native.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/toNative.ts-->
```

## Syntaxe

```ts
export function toNative<
	GenericInput extends TheDate | SerializedTheDate,
>(
	input: GenericInput,
): Date;

export function toNative<
	GenericInput extends TheTime | SerializedTheTime,
>(
	input: GenericInput,
): number;
```

## Paramètres

- `input` : date ou durée Chrono, ou sa forme sérialisée valide.

## Valeur de retour

Retourne une nouvelle `Date` native pour une date, ou un nombre signé de millisecondes pour une durée. La surcharge dépend de la nature de l’entrée. Cette conversion sert notamment à interagir avec des API JavaScript.

## Voir aussi

- [DChrono.toTimestamp](/fr/v1/api/lang/chrono/toTimestamp) : lire un timestamp en millisecondes.
- [DChrono.toTimeValue](/fr/v1/api/lang/chrono/toTimeValue) : lire une durée en millisecondes.

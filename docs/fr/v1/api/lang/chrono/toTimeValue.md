---
title: "DChrono.toTimeValue - Référence API Chrono"
description: "DChrono.toTimeValue lit la valeur numérique d’une durée Chrono."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toTimestamp"
  link: "/fr/v1/api/lang/chrono/toTimestamp"
next:
  text: "toNative"
  link: "/fr/v1/api/lang/chrono/toNative"
---

# toTimeValue

`DChrono.toTimeValue` lit la valeur numérique d’une durée Chrono.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/toTimeValue.ts-->
```

## Syntaxe

```ts
export function toTimeValue(
	time: TheTime | SerializedTheTime,
): number;
```

## Paramètres

- `time` : durée Chrono ou chaîne de durée sérialisée valide.

## Valeur de retour

Retourne la durée signée en millisecondes, sous forme de nombre. Cette valeur est une quantité de temps et non un timestamp.

## Voir aussi

- [DChrono.computeTime](/fr/v1/api/lang/chrono/computeTime) : exprimer une durée dans une autre unité.
- [DChrono.formatTime](/fr/v1/api/lang/chrono/formatTime) : afficher les composantes d’une durée.

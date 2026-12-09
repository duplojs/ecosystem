---
title: "DChrono.getMilliseconds - Référence API Chrono"
description: "DChrono.getMilliseconds lit les millisecondes d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getSecond"
  link: "/fr/v1/api/lang/chrono/getSecond"
next:
  text: "getFirstDayOfWeek"
  link: "/fr/v1/api/lang/chrono/getFirstDayOfWeek"
---

# getMilliseconds

`DChrono.getMilliseconds` lit les millisecondes d’une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getMilliseconds.ts-->
```

## Syntaxe

```ts
export function getMilliseconds<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
): number;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.

## Valeur de retour

Retourne les millisecondes, de 0 à 999 sous forme de nombre.

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher une date dans un fuseau choisi.

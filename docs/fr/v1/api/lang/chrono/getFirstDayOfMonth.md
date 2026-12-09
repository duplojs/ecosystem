---
title: "DChrono.getFirstDayOfMonth - Référence API Chrono"
description: "DChrono.getFirstDayOfMonth retourne le début du mois UTC d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getLastDayOfWeek"
  link: "/fr/v1/api/lang/chrono/getLastDayOfWeek"
next:
  text: "getLastDayOfMonth"
  link: "/fr/v1/api/lang/chrono/getLastDayOfMonth"
---

# getFirstDayOfMonth

`DChrono.getFirstDayOfMonth` retourne le début du mois UTC d’une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getFirstDayOfMonth.ts-->
```

## Syntaxe

```ts
export function getFirstDayOfMonth<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.

## Valeur de retour

Retourne une nouvelle `TheDate` représentant le premier jour du mois à `00:00:00.000` UTC. La date initiale reste inchangée.

## Voir aussi

- [DChrono.getLastDayOfMonth](/fr/v1/api/lang/chrono/getLastDayOfMonth) : obtenir la fin du même mois UTC.

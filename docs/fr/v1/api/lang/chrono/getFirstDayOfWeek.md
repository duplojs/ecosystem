---
title: "DChrono.getFirstDayOfWeek - Référence API Chrono"
description: "DChrono.getFirstDayOfWeek retourne le début de la semaine UTC d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getMilliseconds"
  link: "/fr/v1/api/lang/chrono/getMilliseconds"
next:
  text: "getLastDayOfWeek"
  link: "/fr/v1/api/lang/chrono/getLastDayOfWeek"
---

# getFirstDayOfWeek

`DChrono.getFirstDayOfWeek` retourne le début de la semaine UTC d’une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getFirstDayOfWeek.ts-->
```

## Syntaxe

```ts
export function getFirstDayOfWeek<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.

## Valeur de retour

Retourne une nouvelle `TheDate` représentant le lundi à `00:00:00.000` UTC. La date initiale reste inchangée.

## Voir aussi

- [DChrono.getLastDayOfWeek](/fr/v1/api/lang/chrono/getLastDayOfWeek) : obtenir la fin de la même semaine UTC.

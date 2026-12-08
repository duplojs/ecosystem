---
title: "DChrono.getLastDayOfWeek | référence API Chrono"
description: "DChrono.getLastDayOfWeek retourne la fin de la semaine UTC d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getFirstDayOfWeek"
  link: "/fr/v1/api/lang/chrono/getFirstDayOfWeek"
next:
  text: "getFirstDayOfMonth"
  link: "/fr/v1/api/lang/chrono/getFirstDayOfMonth"
---

# getLastDayOfWeek

`DChrono.getLastDayOfWeek` retourne la fin de la semaine UTC d’une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getLastDayOfWeek.ts-->
```

## Syntaxe

```ts
export function getLastDayOfWeek<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.

## Valeur de retour

Retourne une nouvelle `TheDate` représentant le dimanche à `23:59:59.999` UTC. La date initiale reste inchangée.

## Voir aussi

- [DChrono.getFirstDayOfWeek](/fr/v1/api/lang/chrono/getFirstDayOfWeek) : obtenir le début de la même semaine UTC.

---
title: "DChrono.getLastDayOfMonth | référence API Chrono"
description: "DChrono.getLastDayOfMonth retourne la fin du mois UTC d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getFirstDayOfMonth"
  link: "/fr/v1/api/lang/chrono/getFirstDayOfMonth"
next:
  text: "round"
  link: "/fr/v1/api/lang/chrono/round"
---

# getLastDayOfMonth

`DChrono.getLastDayOfMonth` retourne la fin du mois UTC d’une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getLastDayOfMonth/index.ts-->
```

## Syntaxe

```ts
export function getLastDayOfMonth<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.

## Valeur de retour

Retourne une nouvelle `TheDate` représentant le dernier jour du mois à `23:59:59.999` UTC. La date initiale reste inchangée.

## Exemples complémentaires

### Déterminer les bornes d’un mois de reporting

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getLastDayOfMonth/usage.ts-->
```

## Voir aussi

- [DChrono.getFirstDayOfMonth](/fr/v1/api/lang/chrono/getFirstDayOfMonth) : obtenir le début du même mois UTC.

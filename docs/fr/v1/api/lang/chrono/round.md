---
title: "DChrono.round | référence API Chrono"
description: "DChrono.round ramène une date au début d’une unité calendaire UTC."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getLastDayOfMonth"
  link: "/fr/v1/api/lang/chrono/getLastDayOfMonth"
next:
  text: "addTime"
  link: "/fr/v1/api/lang/chrono/addTime"
---

# round

`DChrono.round` ramène une date au début d’une unité calendaire UTC.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/round/index.ts-->
```

## Syntaxe

```ts
export function round(
	date: TheDate | SerializedTheDate,
	unit?: RoundUnit,
): TheDate;
```

### Type auxiliaire

```ts
export type RoundUnit = Exclude<Unit, "millisecond">;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `unit` : unité de précision, `"day"` par défaut. Les valeurs possibles sont `"second"`, `"minute"`, `"hour"`, `"day"`, `"month"` et `"year"`.

## Valeur de retour

Retourne une nouvelle `TheDate` au début de la période UTC contenant la date. Les composantes plus petites que l’unité sont ramenées à zéro, ou à 1 pour le mois et le jour. La date initiale reste inchangée.

Cet arrondi ramène toujours au début de la période. Il ne choisit pas la borne la plus proche et ne prend pas de mode d’arrondi ni de fuseau horaire.

## Exemples complémentaires

### Comparer les unités

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/round/usage.ts-->
```

## Voir aussi

- [DChrono.getFirstDayOfMonth](/fr/v1/api/lang/chrono/getFirstDayOfMonth) : obtenir le début du mois UTC.

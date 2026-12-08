---
title: "DChrono.minDate | référence API Chrono"
description: "`DChrono.minDate` retourne la date la plus ancienne d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "closestTo"
  link: "/fr/v1/api/lang/chrono/closestTo"
next:
  text: "maxDate"
  link: "/fr/v1/api/lang/chrono/maxDate"
---

# minDate

`DChrono.minDate` retourne la date la plus ancienne d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/minDate.ts-->
```

## Syntaxe

```ts
export function minDate<
	GenericDates extends (TheDate | SerializedTheDate)[],
>(
	dates: GenericDates & DArray.RequireAtLeastElements<GenericDates, 1>,
): TheDate;
```

## Paramètres

- `dates` : tableau mutable non vide de `TheDate` ou de chaînes de dates sérialisées valides. Les deux formes peuvent être mélangées.

## Valeur de retour

Retourne une nouvelle `TheDate` correspondant à la valeur minimale en millisecondes. TypeScript exige que le tableau soit connu comme contenant au moins un élément. Le type de retour ne contient donc pas `undefined`. Pour un tableau de longueur inconnue, établir d’abord sa non-vacuité.

## Voir aussi

- [DChrono.maxDate](/fr/v1/api/lang/chrono/maxDate) : rechercher la valeur maximale.
- [DChrono.sortDates](/fr/v1/api/lang/chrono/sortDates) : ordonner toute la collection.

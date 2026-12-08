---
title: "DChrono.maxDate | référence API Chrono"
description: "`DChrono.maxDate` retourne la date la plus récente d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "minDate"
  link: "/fr/v1/api/lang/chrono/minDate"
next:
  text: "sortDates"
  link: "/fr/v1/api/lang/chrono/sortDates"
---

# maxDate

`DChrono.maxDate` retourne la date la plus récente d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/maxDate.ts-->
```

## Syntaxe

```ts
export function maxDate<
	GenericDates extends (TheDate | SerializedTheDate)[],
>(
	dates: GenericDates & DArray.RequireAtLeastElements<GenericDates, 1>,
): TheDate;
```

## Paramètres

- `dates` : tableau mutable non vide de `TheDate` ou de chaînes de dates sérialisées valides. Les deux formes peuvent être mélangées.

## Valeur de retour

Retourne une nouvelle `TheDate` correspondant à la valeur maximale en millisecondes. TypeScript exige que le tableau soit connu comme contenant au moins un élément. Le type de retour ne contient donc pas `undefined`. Pour un tableau de longueur inconnue, établir d’abord sa non-vacuité.

## Voir aussi

- [DChrono.minDate](/fr/v1/api/lang/chrono/minDate) : rechercher la valeur minimale.
- [DChrono.sortDates](/fr/v1/api/lang/chrono/sortDates) : ordonner toute la collection.

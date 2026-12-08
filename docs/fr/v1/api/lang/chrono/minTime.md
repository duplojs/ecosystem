---
title: "DChrono.minTime | référence API Chrono"
description: "`DChrono.minTime` retourne la durée la plus courte d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "sortDates"
  link: "/fr/v1/api/lang/chrono/sortDates"
next:
  text: "maxTime"
  link: "/fr/v1/api/lang/chrono/maxTime"
---

# minTime

`DChrono.minTime` retourne la durée la plus courte d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/minTime.ts-->
```

## Syntaxe

```ts
export function minTime<
	GenericTimes extends (TheTime | SerializedTheTime)[],
>(
	times: GenericTimes & DArray.RequireAtLeastElements<GenericTimes, 1>,
): TheTime;
```

## Paramètres

- `times` : tableau mutable non vide de `TheTime` ou de chaînes de durées sérialisées valides. Les deux formes peuvent être mélangées.

## Valeur de retour

Retourne une nouvelle `TheTime` correspondant à la valeur minimale en millisecondes. TypeScript exige que le tableau soit connu comme contenant au moins un élément. Le type de retour ne contient donc pas `undefined`. Pour un tableau de longueur inconnue, établir d’abord sa non-vacuité. La comparaison tient compte du signe des durées.

## Voir aussi

- [DChrono.maxTime](/fr/v1/api/lang/chrono/maxTime) : rechercher la valeur maximale.
- [DChrono.sortTimes](/fr/v1/api/lang/chrono/sortTimes) : ordonner toute la collection.

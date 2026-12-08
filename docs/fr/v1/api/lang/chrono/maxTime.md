---
title: "DChrono.maxTime | référence API Chrono"
description: "`DChrono.maxTime` retourne la durée la plus longue d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "minTime"
  link: "/fr/v1/api/lang/chrono/minTime"
next:
  text: "sortTimes"
  link: "/fr/v1/api/lang/chrono/sortTimes"
---

# maxTime

`DChrono.maxTime` retourne la durée la plus longue d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/maxTime.ts-->
```

## Syntaxe

```ts
export function maxTime<
	GenericTimes extends (TheTime | SerializedTheTime)[],
>(
	times: GenericTimes & DArray.RequireAtLeastElements<GenericTimes, 1>,
): TheTime;
```

## Paramètres

- `times` : tableau mutable non vide de `TheTime` ou de chaînes de durées sérialisées valides. Les deux formes peuvent être mélangées.

## Valeur de retour

Retourne une nouvelle `TheTime` correspondant à la valeur maximale en millisecondes. TypeScript exige que le tableau soit connu comme contenant au moins un élément. Le type de retour ne contient donc pas `undefined`. Pour un tableau de longueur inconnue, établir d’abord sa non-vacuité. La comparaison tient compte du signe des durées.

## Voir aussi

- [DChrono.minTime](/fr/v1/api/lang/chrono/minTime) : rechercher la valeur minimale.
- [DChrono.sortTimes](/fr/v1/api/lang/chrono/sortTimes) : ordonner toute la collection.

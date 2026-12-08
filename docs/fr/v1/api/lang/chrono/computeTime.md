---
title: "DChrono.computeTime | référence API Chrono"
description: "DChrono.computeTime exprime une durée dans l’unité demandée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toDateISOString"
  link: "/fr/v1/api/lang/chrono/toDateISOString"
next:
  text: "formatDate"
  link: "/fr/v1/api/lang/chrono/formatDate"
---

# computeTime

`DChrono.computeTime` exprime une durée dans l’unité demandée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/computeTime.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function computeTime<
	GenericTime extends TheTime | SerializedTheTime,
>(
	unit: ComputeTimeUnit,
): (
	time: GenericTime,
) => number;
```

### Signature directe

```ts
export function computeTime(
	time: TheTime | SerializedTheTime,
	unit: ComputeTimeUnit,
): number;
```

## Paramètres

- `time` : durée Chrono ou chaîne de durée sérialisée valide.
- `unit` : `"week"`, `"day"`, `"hour"`, `"minute"`, `"second"` ou `"millisecond"`. Une semaine vaut sept jours et un jour vaut 24 heures.

## Valeur de retour

Retourne la durée totale signée dans l’unité choisie, sous forme de nombre éventuellement fractionnaire, sans arrondi. Pour une représentation textuelle décomposée, utiliser `formatTime`.

## Voir aussi

- [DChrono.formatTime](/fr/v1/api/lang/chrono/formatTime) : afficher les composantes d’une durée.
- [DChrono.toTimeValue](/fr/v1/api/lang/chrono/toTimeValue) : lire une durée en millisecondes.

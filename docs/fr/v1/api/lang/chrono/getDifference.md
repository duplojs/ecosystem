---
title: "DChrono.getDifference | référence API Chrono"
description: "DChrono.getDifference calcule la durée signée entre une date et une date de référence."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "subtractTime"
  link: "/fr/v1/api/lang/chrono/subtractTime"
next:
  text: "addYears"
  link: "/fr/v1/api/lang/chrono/addYears"
---

# getDifference

`DChrono.getDifference` calcule la durée signée entre une date et une date de référence.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getDifference/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function getDifference(
	referenceDate: TheDate | SerializedTheDate,
): (
	date: TheDate | SerializedTheDate,
) => TheTime;
```

### Signature directe

```ts
export function getDifference(
	date: TheDate | SerializedTheDate,
	referenceDate: TheDate | SerializedTheDate,
): TheTime;
```

## Paramètres

- `date` : date à comparer, sous forme de `TheDate` ou de chaîne de date sérialisée valide.
- `referenceDate` : date de référence, sous les mêmes formes.

## Valeur de retour

Retourne une `TheTime` correspondant à `date - referenceDate`. Elle est positive si `date` est postérieure à la référence, négative si elle est antérieure et nulle si les deux instants sont identiques. La différence en millisecondes est bornée à l’intervalle représentable par `TheTime`.

La forme curifiée reçoit d’abord la référence, puis la date à comparer. Elle peut être utilisée dans un `pipe`.

## Exemples complémentaires

### Fixer la référence dans un pipe

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getDifference/pipe.ts-->
```

## Voir aussi

- [DChrono.computeTime](/fr/v1/api/lang/chrono/computeTime) : exprimer la durée obtenue dans une unité choisie.
- [DChrono.addTime](/fr/v1/api/lang/chrono/addTime) : appliquer une durée à une date.

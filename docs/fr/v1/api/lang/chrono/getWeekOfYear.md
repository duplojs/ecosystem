---
title: "DChrono.getWeekOfYear | référence API Chrono"
description: "DChrono.getWeekOfYear lit le numéro ISO de la semaine d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getDayOfYear"
  link: "/fr/v1/api/lang/chrono/getDayOfYear"
next:
  text: "getHour"
  link: "/fr/v1/api/lang/chrono/getHour"
---

# getWeekOfYear

`DChrono.getWeekOfYear` lit le numéro ISO de la semaine d’une date. La lecture utilise UTC par défaut ou le fuseau demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getWeekOfYear/index.ts-->
```

## Syntaxe

```ts
export function getWeekOfYear<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
	timezone?: Timezone,
): number;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `timezone` : fuseau horaire de lecture, `"UTC"` par défaut. Un autre fuseau doit être pris en charge par `Intl.DateTimeFormat`.

## Valeur de retour

Retourne le numéro de semaine ISO, de 1 à 53 sous forme de nombre.

Une semaine ISO commence le lundi. La semaine 1 est celle qui contient le 4 janvier, ou le premier jeudi de l’année. En début ou en fin d’année, le numéro peut donc appartenir à l’année ISO précédente ou suivante. La fonction retourne seulement le numéro, pas l’année ISO.

## Exemples complémentaires

### Lire les semaines au changement d’année

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getWeekOfYear/usage.ts-->
```

## Voir aussi

- [DChrono.getDayOfWeek](/fr/v1/api/lang/chrono/getDayOfWeek) : lire le jour de la semaine.

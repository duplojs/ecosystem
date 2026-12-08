---
title: "DChrono.getDayOfMonth | référence API Chrono"
description: "DChrono.getDayOfMonth lit le jour du mois d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getMonth"
  link: "/fr/v1/api/lang/chrono/getMonth"
next:
  text: "getDayOfWeek"
  link: "/fr/v1/api/lang/chrono/getDayOfWeek"
---

# getDayOfMonth

`DChrono.getDayOfMonth` lit le jour du mois d’une date. La lecture utilise UTC par défaut ou le fuseau demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getDayOfMonth.ts-->
```

## Syntaxe

```ts
export function getDayOfMonth<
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

Retourne le jour du mois, de 1 à 31 selon le mois sous forme de nombre.

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher une date dans un fuseau choisi.

---
title: "DChrono.getDayOfYear - Référence API Chrono"
description: "DChrono.getDayOfYear lit le numéro du jour dans l’année."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getDayOfWeek"
  link: "/fr/v1/api/lang/chrono/getDayOfWeek"
next:
  text: "getWeekOfYear"
  link: "/fr/v1/api/lang/chrono/getWeekOfYear"
---

# getDayOfYear

`DChrono.getDayOfYear` lit le numéro du jour dans l’année. La lecture utilise UTC par défaut ou le fuseau demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getDayOfYear/index.ts-->
```

## Syntaxe

```ts
export function getDayOfYear<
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

Retourne le numéro du jour dans l’année, de 1 pour le 1er janvier à 365 ou 366 pour le 31 décembre sous forme de nombre.

## Exemples complémentaires

### Tenir compte d’une année bissextile

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getDayOfYear/usage.ts-->
```

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher une date dans un fuseau choisi.

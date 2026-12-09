---
title: "DChrono.getDayOfWeek - Référence API Chrono"
description: "DChrono.getDayOfWeek lit le jour de la semaine d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getDayOfMonth"
  link: "/fr/v1/api/lang/chrono/getDayOfMonth"
next:
  text: "getDayOfYear"
  link: "/fr/v1/api/lang/chrono/getDayOfYear"
---

# getDayOfWeek

`DChrono.getDayOfWeek` lit le jour de la semaine d’une date. La lecture utilise UTC par défaut ou le fuseau demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getDayOfWeek/index.ts-->
```

## Syntaxe

```ts
export function getDayOfWeek<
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

Retourne le jour de la semaine, de 0 pour dimanche à 6 pour samedi sous forme de nombre.

## Exemples complémentaires

### Distinguer dimanche et lundi

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getDayOfWeek/usage.ts-->
```

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher une date dans un fuseau choisi.

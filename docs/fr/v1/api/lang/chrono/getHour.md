---
title: "DChrono.getHour | référence API Chrono"
description: "DChrono.getHour lit l’heure d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getWeekOfYear"
  link: "/fr/v1/api/lang/chrono/getWeekOfYear"
next:
  text: "getMinute"
  link: "/fr/v1/api/lang/chrono/getMinute"
---

# getHour

`DChrono.getHour` lit l’heure d’une date. La lecture utilise UTC par défaut ou le fuseau demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getHour.ts-->
```

## Syntaxe

```ts
export function getHour<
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

Retourne l’heure UTC de 0 à 23 ou l’heure affichée dans le fuseau choisi sous forme de nombre.

Avec un fuseau autre que `UTC`, la lecture utilise `Intl.DateTimeFormat` avec le cycle horaire de la locale `en-US`. Selon le moteur, minuit peut être représenté par `24`.

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher une date dans un fuseau choisi.

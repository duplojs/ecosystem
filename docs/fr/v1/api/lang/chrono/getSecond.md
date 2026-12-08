---
title: "DChrono.getSecond | référence API Chrono"
description: "DChrono.getSecond lit les secondes d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getMinute"
  link: "/fr/v1/api/lang/chrono/getMinute"
next:
  text: "getMilliseconds"
  link: "/fr/v1/api/lang/chrono/getMilliseconds"
---

# getSecond

`DChrono.getSecond` lit les secondes d’une date. La lecture utilise UTC par défaut ou le fuseau demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getSecond.ts-->
```

## Syntaxe

```ts
export function getSecond<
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

Retourne les secondes, de 0 à 59 sous forme de nombre.

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher une date dans un fuseau choisi.

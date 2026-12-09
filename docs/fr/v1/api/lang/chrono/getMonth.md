---
title: "DChrono.getMonth - Référence API Chrono"
description: "DChrono.getMonth lit le numéro du mois d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getYear"
  link: "/fr/v1/api/lang/chrono/getYear"
next:
  text: "getDayOfMonth"
  link: "/fr/v1/api/lang/chrono/getDayOfMonth"
---

# getMonth

`DChrono.getMonth` lit le numéro du mois d’une date. La lecture utilise UTC par défaut ou le fuseau demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getMonth.ts-->
```

## Syntaxe

```ts
export function getMonth<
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

Retourne le mois, de 1 pour janvier à 12 pour décembre sous forme de nombre.

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher une date dans un fuseau choisi.

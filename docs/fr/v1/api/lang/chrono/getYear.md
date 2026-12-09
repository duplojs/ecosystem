---
title: "DChrono.getYear - Référence API Chrono"
description: "DChrono.getYear lit l’année d’une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "applyTimezone"
  link: "/fr/v1/api/lang/chrono/applyTimezone"
next:
  text: "getMonth"
  link: "/fr/v1/api/lang/chrono/getMonth"
---

# getYear

`DChrono.getYear` lit l’année d’une date. La lecture utilise UTC par défaut ou le fuseau demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getYear/index.ts-->
```

## Syntaxe

```ts
export function getYear<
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

Retourne l’année sous forme de nombre.

## Exemples complémentaires

### Changer de fuseau près du Nouvel An

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getYear/usage.ts-->
```

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher une date dans un fuseau choisi.

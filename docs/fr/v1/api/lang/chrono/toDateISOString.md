---
title: "DChrono.toDateISOString | référence API Chrono"
description: "DChrono.toDateISOString convertit une date Chrono en chaîne ISO UTC."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toNative"
  link: "/fr/v1/api/lang/chrono/toNative"
next:
  text: "computeTime"
  link: "/fr/v1/api/lang/chrono/computeTime"
---

# toDateISOString

`DChrono.toDateISOString` convertit une date Chrono en chaîne ISO UTC.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/toDateISOString.ts-->
```

## Syntaxe

```ts
export function toDateISOString<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
): string;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.

## Valeur de retour

Retourne la représentation ISO 8601 UTC produite par `Date.toISOString()`, avec les millisecondes et le suffixe `Z`. Elle convient aux échanges techniques. Pour un affichage configurable, utiliser `formatDate`.

## Voir aussi

- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher un instant dans un fuseau choisi.
- [DChrono.serialize](/fr/v1/api/lang/chrono/serialize) : produire une chaîne Chrono pour le transport.

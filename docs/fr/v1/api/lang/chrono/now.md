---
title: "DChrono.now | crée l'instant courant"
description: "DChrono.now crée l'instant courant."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createTimeOrThrow"
  link: "/fr/v1/api/lang/chrono/createTimeOrThrow"
next:
  text: "today"
  link: "/fr/v1/api/lang/chrono/today"
---

# now

`DChrono.now` crée une date relative à l'horloge du système.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/now.ts-->
```

## Syntaxe

```ts
export function now(): TheDate;
```

## Valeur de retour

Retourne une `TheDate` correspondant à l'instant de l'appel, lu sur l'horloge du système. La valeur est un timestamp et ne contient pas de fuseau horaire.

## Voir aussi

- [DChrono.today](/fr/v1/api/lang/chrono/today) : créer une autre date relative au moment présent.

---
title: "DChrono.yesterday | crée l'instant situé 24 heures avant l'instant courant"
description: "DChrono.yesterday crée l'instant situé 24 heures avant l'instant courant."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "tomorrow"
  link: "/fr/v1/api/lang/chrono/tomorrow"
next:
  text: "isDate"
  link: "/fr/v1/api/lang/chrono/isDate"
---

# yesterday

`DChrono.yesterday` crée une date relative à l'horloge du système.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/yesterday.ts-->
```

## Syntaxe

```ts
export function yesterday(): TheDate;
```

## Valeur de retour

Retourne une `TheDate` dont le timestamp est celui de l'horloge au moment de l'appel, diminué exactement de 24 heures. Cette durée fixe conserve l'heure UTC et ne correspond pas nécessairement à minuit ni à la même heure locale après un changement de fuseau ou d'heure d'été.

## Voir aussi

- [DChrono.today](/fr/v1/api/lang/chrono/today) : créer une autre date relative au moment présent.

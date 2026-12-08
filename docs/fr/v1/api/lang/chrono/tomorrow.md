---
title: "DChrono.tomorrow | crée l'instant situé 24 heures après l'instant courant"
description: "DChrono.tomorrow crée l'instant situé 24 heures après l'instant courant."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "today"
  link: "/fr/v1/api/lang/chrono/today"
next:
  text: "yesterday"
  link: "/fr/v1/api/lang/chrono/yesterday"
---

# tomorrow

`DChrono.tomorrow` crée une date relative à l'horloge du système.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/tomorrow.ts-->
```

## Syntaxe

```ts
export function tomorrow(): TheDate;
```

## Valeur de retour

Retourne une `TheDate` dont le timestamp est celui de l'horloge au moment de l'appel, augmenté exactement de 24 heures. Cette durée fixe conserve l'heure UTC et ne correspond pas nécessairement à minuit ni à la même heure locale après un changement de fuseau ou d'heure d'été.

## Voir aussi

- [DChrono.today](/fr/v1/api/lang/chrono/today) : créer une autre date relative au moment présent.

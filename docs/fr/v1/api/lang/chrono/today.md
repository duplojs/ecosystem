---
title: "DChrono.today | crée le début du jour courant en UTC"
description: "DChrono.today crée le début du jour courant en UTC."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "now"
  link: "/fr/v1/api/lang/chrono/now"
next:
  text: "tomorrow"
  link: "/fr/v1/api/lang/chrono/tomorrow"
---

# today

`DChrono.today` crée une date relative à l'horloge du système.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/today.ts-->
```

## Syntaxe

```ts
export function today(): TheDate;
```

## Valeur de retour

Retourne une `TheDate` correspondant à minuit UTC au début du jour courant. La date peut différer du jour local selon le fuseau de l'utilisateur.

## Voir aussi

- [DChrono.now](/fr/v1/api/lang/chrono/now) : créer une autre date relative au moment présent.

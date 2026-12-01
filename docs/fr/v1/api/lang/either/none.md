---
title: "DEither.none | représenter une absence"
description: "DEither.none crée un Left qui représente une absence dans un Maybe."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "some"
  link: "/fr/v1/api/lang/either/some"
next:
  text: "toMaybe"
  link: "/fr/v1/api/lang/either/toMaybe"
---

# none

Crée un `Left` qui représente une absence dans un `Maybe`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/none.ts-->
```

## Syntaxe

```ts
export function none(): None;
```

## Valeur de retour

Retourne un `None` portant l’information `none` et la valeur `null`.

## Voir aussi

- [DEither.some](/fr/v1/api/lang/either/some) : représenter une valeur présente.
- [DEither.toMaybe](/fr/v1/api/lang/either/toMaybe) : convertir une valeur ou une absence en `Maybe`.
- [DEither.unwrapOr](/fr/v1/api/lang/either/unwrapOr) : fournir une valeur de remplacement.

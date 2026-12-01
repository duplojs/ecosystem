---
title: "DEither.fail | créer un échec sans valeur"
description: "DEither.fail crée un Left standardisé qui représente un échec sans valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "ok"
  link: "/fr/v1/api/lang/either/ok"
next:
  text: "error"
  link: "/fr/v1/api/lang/either/error"
---

# fail

Crée un `Left` standardisé qui représente un échec sans valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/fail.ts-->
```

## Syntaxe

```ts
export function fail(): Fail;
```

## Valeur de retour

Retourne un `Fail` portant l’information `fail`. Sa valeur est `undefined` à l’exécution et son type est `void`.

## Voir aussi

- [DEither.ok](/fr/v1/api/lang/either/ok) : représenter une réussite sans valeur.
- [DEither.error](/fr/v1/api/lang/either/error) : représenter un échec avec une valeur.

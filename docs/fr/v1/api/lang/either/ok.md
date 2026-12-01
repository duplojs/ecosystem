---
title: "DEither.ok | créer une réussite sans valeur"
description: "DEither.ok crée un Right standardisé qui représente une réussite sans valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "success"
  link: "/fr/v1/api/lang/either/success"
next:
  text: "fail"
  link: "/fr/v1/api/lang/either/fail"
---

# ok

Crée un `Right` standardisé qui représente une réussite sans valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/ok.ts-->
```

## Syntaxe

```ts
export function ok(): Ok;
```

## Valeur de retour

Retourne un `Ok` portant l’information `ok`. Sa valeur est `undefined` à l’exécution et son type est `void`.

## Voir aussi

- [DEither.success](/fr/v1/api/lang/either/success) : représenter une réussite avec une valeur.
- [DEither.fail](/fr/v1/api/lang/either/fail) : représenter un échec sans valeur.

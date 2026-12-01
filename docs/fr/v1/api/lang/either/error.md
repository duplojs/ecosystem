---
title: "DEither.error | créer un échec avec une valeur"
description: "DEither.error crée un Left standardisé qui représente un échec et contient une valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "fail"
  link: "/fr/v1/api/lang/either/fail"
next:
  text: "some"
  link: "/fr/v1/api/lang/either/some"
---

# error

Crée un `Left` standardisé qui représente un échec et contient une valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/error.ts-->
```

## Syntaxe

```ts
export function error<
	const GenericValue extends unknown,
>(
	value: GenericValue,
): Error<GenericValue>;
```

## Paramètres

- `value` : valeur associée à l’échec.

## Valeur de retour

Retourne un `Error` portant l’information `error` et la valeur fournie. Son type conserve le type de la valeur, y compris les types littéraux. La valeur peut être de tout type, elle ne doit pas nécessairement être une exception JavaScript.

## Voir aussi

- [DEither.fail](/fr/v1/api/lang/either/fail) : représenter un échec sans valeur.
- [DEither.success](/fr/v1/api/lang/either/success) : représenter une réussite avec une valeur.
- [DEither.unwrapLeft](/fr/v1/api/lang/either/unwrapLeft) : récupérer la valeur d’un `Left`.

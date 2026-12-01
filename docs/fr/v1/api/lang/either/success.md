---
title: "DEither.success | créer une réussite avec une valeur"
description: "DEither.success crée un Right standardisé qui représente une réussite et contient une valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "result"
  link: "/fr/v1/api/lang/either/result"
next:
  text: "ok"
  link: "/fr/v1/api/lang/either/ok"
---

# success

Crée un `Right` standardisé qui représente une réussite et contient une valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/success.ts-->
```

## Syntaxe

```ts
export function success<
	const GenericValue extends unknown,
>(
	value: GenericValue,
): Success<GenericValue>;
```

## Paramètres

- `value` : valeur associée à la réussite.

## Valeur de retour

Retourne un `Success` portant l’information `success` et la valeur fournie. Son type conserve le type de la valeur, y compris les types littéraux.

## Voir aussi

- [DEither.ok](/fr/v1/api/lang/either/ok) : représenter une réussite sans valeur.
- [DEither.error](/fr/v1/api/lang/either/error) : représenter un échec avec une valeur.
- [DEither.unwrapRight](/fr/v1/api/lang/either/unwrapRight) : récupérer la valeur d’un `Right`.

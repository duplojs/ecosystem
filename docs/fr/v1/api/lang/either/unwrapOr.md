---
title: "DEither.unwrapOr | extraire avec une valeur de repli"
description: "DEither.unwrapOr extrait la valeur d’un `Right` ou retourne une valeur de remplacement pour toute autre entrée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapSelection"
  link: "/fr/v1/api/lang/either/unwrapSelection"
next:
  text: "unwrapOtherwise"
  link: "/fr/v1/api/lang/either/unwrapOtherwise"
---

# unwrapOr

Extrait la valeur d’un `Right` ou retourne une valeur de remplacement pour toute autre entrée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapOr.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function unwrapOr<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericValue extends unknown,
>(
	value: GenericValue,
): (
	input: GenericInput,
) => (
	| GetValue<Extract<GenericInput, Right>>
	| GenericValue
);
```

### Signature directe

```ts
export function unwrapOr<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericValue extends unknown,
>(
	input: GenericInput,
	value: GenericValue,
): (
	| GetValue<Extract<GenericInput, Right>>
	| GenericValue
);
```

## Paramètres

- `input` : résultat ou autre valeur à examiner.
- `value` : valeur de remplacement, évaluée avant l’appel.

## Valeur de retour

Si `input` est un `Right`, retourne sa valeur contenue. Sinon, retourne `value`, y compris pour un `Left` ou une valeur qui n’est pas un `Either`.

Le type de retour réunit les valeurs des `Right` possibles et le type de `value`, même si l’entrée est connue comme un `Right`. La forme curifiée retourne une fonction utilisable dans un `pipe`.

## Voir aussi

- [DEither.unwrapOtherwise](/fr/v1/api/lang/either/unwrapOtherwise) : calculer le repli uniquement lorsqu’il est nécessaire.

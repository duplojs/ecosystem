---
title: "DEither.unwrapOtherwise | extraire avec un repli calculé"
description: "DEither.unwrapOtherwise extrait la valeur d’un `Right` ou calcule une valeur de remplacement pour toute autre entrée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapOr"
  link: "/fr/v1/api/lang/either/unwrapOr"
next:
  text: "unwrapRightOrThrow"
  link: "/fr/v1/api/lang/either/unwrapRightOrThrow"
---

# unwrapOtherwise

Extrait la valeur d’un `Right` ou calcule une valeur de remplacement pour toute autre entrée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapOtherwise.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function unwrapOtherwise<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericValue extends unknown,
>(
	value: () => GenericValue,
): (
	input: GenericInput,
) => (
	| GetValue<Extract<GenericInput, Right>>
	| GenericValue
);
```

### Signature directe

```ts
export function unwrapOtherwise<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericValue extends unknown,
>(
	input: GenericInput,
	value: () => GenericValue,
): (
	| GetValue<Extract<GenericInput, Right>>
	| GenericValue
);
```

## Paramètres

- `input` : résultat ou autre valeur à examiner.
- `value` : callback sans argument qui produit la valeur de remplacement. Elle est appelée seulement si `input` n’est pas un `Right`.

## Valeur de retour

Si `input` est un `Right`, retourne sa valeur contenue sans appeler `value`. Sinon, appelle `value` et retourne son résultat, y compris pour un `Left` ou une valeur qui n’est pas un `Either`.

Le type de retour réunit les valeurs des `Right` possibles et le type produit par `value`, même si l’entrée est connue comme un `Right`. La forme curifiée retourne une fonction utilisable dans un `pipe`.

## Voir aussi

- [DEither.unwrapOr](/fr/v1/api/lang/either/unwrapOr) : fournir directement une valeur de repli.

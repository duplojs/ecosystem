---
title: "DEither.unwrapRightOrThrow | extraire un Right ou lever une exception"
description: "DEither.unwrapRightOrThrow extrait la valeur d’un `Right` ou lève une exception si l’entrée n’est pas un `Right`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapOtherwise"
  link: "/fr/v1/api/lang/either/unwrapOtherwise"
next:
  text: "unwrapLeftOrThrow"
  link: "/fr/v1/api/lang/either/unwrapLeftOrThrow"
---

# unwrapRightOrThrow

Extrait la valeur d’un `Right` ou lève une exception si l’entrée n’est pas un `Right`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapRightOrThrow.ts-->
```

## Syntaxe

```ts
export function unwrapRightOrThrow<
	GenericInput extends unknown,
>(
	input: GenericInput,
): GetValue<Extract<GenericInput, Right>>;
```

## Paramètres

- `input` : valeur à examiner, notamment un `Right` ou un `Left`.

## Valeur de retour

Si `input` est un `Right`, retourne sa valeur contenue. Sinon, lève `DEither.NotRightError`, dont la propriété `value` contient l’entrée reçue.

Pour une union, le type de retour ne contient que les valeurs des variantes `Right`. Une entrée connue comme ne pouvant pas être un `Right` produit le type `never`, mais l’erreur reste levée à l’exécution.

## Voir aussi

- [DEither.unwrapRight](/fr/v1/api/lang/either/unwrapRight) : transmettre les entrées qui ne sont pas des `Right`.

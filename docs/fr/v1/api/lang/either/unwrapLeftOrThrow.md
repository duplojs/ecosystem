---
title: "DEither.unwrapLeftOrThrow | extraire un Left ou lever une exception"
description: "DEither.unwrapLeftOrThrow extrait la valeur d’un `Left` ou lève une exception si l’entrée n’est pas un `Left`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapRightOrThrow"
  link: "/fr/v1/api/lang/either/unwrapRightOrThrow"
next:
  text: "unwrapByInformationOrThrow"
  link: "/fr/v1/api/lang/either/unwrapByInformationOrThrow"
---

# unwrapLeftOrThrow

Extrait la valeur d’un `Left` ou lève une exception si l’entrée n’est pas un `Left`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapLeftOrThrow.ts-->
```

## Syntaxe

```ts
export function unwrapLeftOrThrow<
	GenericInput extends unknown,
>(
	input: GenericInput,
): GetValue<Extract<GenericInput, Left>>;
```

## Paramètres

- `input` : valeur à examiner, notamment un `Left` ou un `Right`.

## Valeur de retour

Si `input` est un `Left`, retourne sa valeur contenue. Sinon, lève `DEither.NotLeftError`, dont la propriété `value` contient l’entrée reçue.

Pour une union, le type de retour ne contient que les valeurs des variantes `Left`. Une entrée connue comme ne pouvant pas être un `Left` produit le type `never`, mais l’erreur reste levée à l’exécution.

## Voir aussi

- [DEither.unwrapLeft](/fr/v1/api/lang/either/unwrapLeft) : transmettre les entrées qui ne sont pas des `Left`.

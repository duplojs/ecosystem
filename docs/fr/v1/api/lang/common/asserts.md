---
title: "DCommon.asserts | référence API Common"
description: "DCommon.asserts : vérifie une valeur avec un prédicat de type et affine son type pour la suite du traitement."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toCurriedPredicate"
  link: "/fr/v1/api/lang/common/toCurriedPredicate"
next:
  text: "forwardAsserts"
  link: "/fr/v1/api/lang/common/forwardAsserts"
---

# asserts

`DCommon.asserts` vérifie une valeur avec un prédicat de type et affine son type pour la suite du traitement.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/asserts.ts-->
```

## Syntaxe

```ts
export function asserts<
	GenericInput extends unknown,
	GenericPredicate extends GenericInput,
>(
	input: GenericInput,
	predicate: (input: GenericInput) => input is GenericPredicate,
): asserts input is GenericPredicate;
```

## Paramètres

- `input` : valeur à vérifier.
- `predicate` : prédicat de type qui reçoit la valeur et indique si elle satisfait la condition.

## Valeur de retour

Ne retourne aucune valeur utile. Si le prédicat réussit, TypeScript affine le type de `input` après l’appel. Si le prédicat échoue, la fonction lève une `DCommon.AssertsError` dont la propriété `value` contient la valeur refusée.

## Points d’attention

Contrairement à un prédicat ordinaire, l’assertion interrompt le traitement en cas d’échec. Elle exige un prédicat de type, pas une fonction simplement typée comme retournant `boolean`.

## Voir aussi

- [DCommon.forwardAsserts](/fr/v1/api/lang/common/forwardAsserts) : vérifier et transmettre une valeur dans une composition.

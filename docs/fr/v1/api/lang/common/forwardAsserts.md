---
title: "DCommon.forwardAsserts | référence API Common"
description: "DCommon.forwardAsserts : vérifie une valeur et la retourne si le prédicat réussit."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asserts"
  link: "/fr/v1/api/lang/common/asserts"
next:
  text: "when"
  link: "/fr/v1/api/lang/common/when"
---

# forwardAsserts

`DCommon.forwardAsserts` vérifie une valeur et la retourne si le prédicat réussit.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/forwardAsserts.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function forwardAsserts<
	GenericInput extends unknown,
	GenericPredicate extends GenericInput,
>(
	predicate: (input: GenericInput) => input is GenericPredicate,
): (input: GenericInput) => GenericPredicate;
```

### Signature curifiée avec prédicat booléen

```ts
export function forwardAsserts<
	GenericInput extends unknown,
>(
	predicate: (input: GenericInput) => boolean,
): (input: GenericInput) => GenericInput;
```

### Signature directe avec prédicat de type

```ts
export function forwardAsserts<
	GenericInput extends unknown,
	GenericPredicate extends GenericInput,
>(
	input: GenericInput,
	predicate: (input: GenericInput) => input is GenericPredicate,
): GenericPredicate;
```

### Signature directe avec prédicat booléen

```ts
export function forwardAsserts<
	GenericInput extends unknown,
>(
	input: GenericInput,
	predicate: (input: GenericInput) => boolean,
): GenericInput;
```

## Paramètres

- `input` : valeur à vérifier.
- `predicate` : fonction qui reçoit la valeur et indique si elle est acceptée.

## Valeur de retour

Retourne la valeur d’origine si le prédicat réussit. Avec un prédicat de type, le type retourné est affiné. Avec un prédicat booléen, le type de l’entrée est conservé. La forme curifiée retourne une fonction de vérification.

## Points d’attention

Si le prédicat échoue, la fonction lève une `DCommon.AssertsError` dont la propriété `value` contient la valeur refusée. À la différence d’un prédicat ordinaire, elle interrompt le traitement au lieu de retourner `false`.

## Voir aussi

- [DCommon.asserts](/fr/v1/api/lang/common/asserts) : affirmer le type d’une variable existante.
- [DCommon.pipe](/fr/v1/api/lang/common/pipe) : composer les étapes d’un traitement.

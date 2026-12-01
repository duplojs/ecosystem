---
title: "DEither.expect | vérifier le type d’un résultat"
description: "DEither.expect vérifie la compatibilité d’un résultat avec un type Either attendu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "extractErrorInLeft"
  link: "/fr/v1/api/lang/either/extractErrorInLeft"
next:
  text: "Either"
  link: "/fr/v1/api/lang/either/"
---

# expect

`DEither.expect` vérifie à la compilation qu’un résultat est compatible avec le type `Either` attendu. Elle permet de vérifier explicitement le contrat d’une opération ou de fournir un type à une expression lorsque l’inférence a besoin d’aide.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/either/expect.ts-->
```

Dans cet exemple, `save` retourne un `Success` dont l’information est `"success"`. Le premier contrôle échoue, car le contrat attend `"saved"`. Le second accepte le type effectivement retourné.

## Syntaxe

```ts
export function expect<
	GenericEither extends Either,
>(
	input: GenericEither,
): GenericEither;
```

Ici, `Either` désigne une union de `Right` et de `Left`.

## Paramètres

- `input` : valeur à vérifier. Son type doit être compatible avec le type `GenericEither`, qui doit lui-même être un `Either`. Fournissez ce type explicitement pour contrôler un contrat précis. Sans argument générique explicite, TypeScript l’infère depuis l’entrée.

## Valeur de retour

Retourne la valeur fournie sans la modifier ni créer de résultat. Son type de retour est `GenericEither`. Si ce type est fourni explicitement, il peut être plus large que le type de l’entrée. Sans type explicite, il est inféré à partir de celle-ci.

Le contrôle porte sur la compatibilité TypeScript, pas sur une égalité stricte des types. Il ne vérifie rien à l’exécution et ne convertit pas une valeur ordinaire en `Either`. Pour vérifier l’égalité stricte de deux types, utilisez `DCommon.ExpectType` avec la règle `"strict"`.

## Voir aussi

- [DEither.isRight](/fr/v1/api/lang/either/isRight) : vérifier à l’exécution si une valeur est un `Right`.
- [DEither.isLeft](/fr/v1/api/lang/either/isLeft) : vérifier à l’exécution si une valeur est un `Left`.

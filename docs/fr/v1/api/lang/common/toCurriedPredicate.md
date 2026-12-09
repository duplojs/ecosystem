---
title: "DCommon.toCurriedPredicate | référence API Common"
description: "DCommon.toCurriedPredicate : adapte un prédicat de type non générique pour faciliter son inférence dans une composition."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "or"
  link: "/fr/v1/api/lang/common/or"
next:
  text: "asserts"
  link: "/fr/v1/api/lang/common/asserts"
---

# toCurriedPredicate

`DCommon.toCurriedPredicate` adapte un prédicat de type non générique pour faciliter son inférence dans une composition.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/toCurriedPredicate.ts-->
```

## Syntaxe

```ts
export function toCurriedPredicate<
	GenericInput extends unknown,
	GenericPredicate extends GenericInput,
>(
	predicate: (input: GenericInput) => input is GenericPredicate,
): (input: GenericInput) => input is GenericPredicate;
```

## Paramètres

- `predicate` : prédicat de type à adapter.

## Valeur de retour

Retourne un prédicat qui transmet son entrée au prédicat fourni et conserve sa garantie de type.

## Points d’attention

Cette fonction accepte un prédicat de type, pas une fonction simplement typée comme retournant `boolean`. Elle sert à apporter le contexte d’inférence attendu par certaines formes curifiées, notamment dans `pipe`.

## Voir aussi

- [DCommon.when](/fr/v1/api/lang/common/when) : appliquer une transformation sous condition.

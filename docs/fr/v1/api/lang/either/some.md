---
title: "DEither.some | représenter une valeur présente"
description: "DEither.some crée un Right qui représente une valeur présente dans un Maybe."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "error"
  link: "/fr/v1/api/lang/either/error"
next:
  text: "none"
  link: "/fr/v1/api/lang/either/none"
---

# some

Crée un `Right` qui représente une valeur présente dans un `Maybe`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/some.ts-->
```

## Syntaxe

```ts
export function some<
	GenericValue extends unknown,
>(
	value: GenericValue,
): Some<GenericValue>;
```

## Paramètres

- `value` : valeur à associer à la présence.

## Valeur de retour

Retourne un `Some` portant l’information `some` et la valeur fournie. Le type de la valeur est inféré sans paramètre générique `const` et peut donc être élargi. La fonction accepte toute valeur, y compris `null` ou `undefined`, sans vérifier sa présence à l’exécution.

## Voir aussi

- [DEither.none](/fr/v1/api/lang/either/none) : représenter une absence.
- [DEither.toMaybe](/fr/v1/api/lang/either/toMaybe) : convertir une valeur ou une absence en `Maybe`.
- [DEither.unwrapRight](/fr/v1/api/lang/either/unwrapRight) : récupérer la valeur d’un `Some`.

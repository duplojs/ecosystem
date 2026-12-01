---
title: "DEither.isRight | reconnaître un Right"
description: "DEither.isRight vérifie si une valeur est un `Right` et affine son type dans la branche correspondante."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncSafeCallback"
  link: "/fr/v1/api/lang/either/asyncSafeCallback"
next:
  text: "isLeft"
  link: "/fr/v1/api/lang/either/isLeft"
---

# isRight

Vérifie si une valeur est un `Right` et affine son type dans la branche correspondante.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/isRight.ts-->
```

## Syntaxe

```ts
export function isRight<
	GenericInput extends unknown,
>(
	input: GenericInput,
): input is Extract<GenericInput, Right>;
```

## Paramètres

- `input` : valeur à vérifier.

## Valeur de retour

Retourne `true` si `input` est un `Right`, sinon `false`. Dans la branche vraie, TypeScript conserve les variantes `Right` de l’union.

## Voir aussi

- [DEither.isLeft](/fr/v1/api/lang/either/isLeft) : reconnaître un `Left`.
- [DEither.hasInformation](/fr/v1/api/lang/either/hasInformation) : distinguer une information précise.

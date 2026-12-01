---
title: "DEither.isLeft | reconnaître un Left"
description: "DEither.isLeft vérifie si une valeur est un `Left` et affine son type dans la branche correspondante."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isRight"
  link: "/fr/v1/api/lang/either/isRight"
next:
  text: "hasInformation"
  link: "/fr/v1/api/lang/either/hasInformation"
---

# isLeft

Vérifie si une valeur est un `Left` et affine son type dans la branche correspondante.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/isLeft.ts-->
```

## Syntaxe

```ts
export function isLeft<
	GenericInput extends unknown,
>(
	input: GenericInput,
): input is Extract<GenericInput, Left>;
```

## Paramètres

- `input` : valeur à vérifier.

## Valeur de retour

Retourne `true` si `input` est un `Left`, sinon `false`. Dans la branche vraie, TypeScript conserve les variantes `Left` de l’union.

## Voir aussi

- [DEither.isRight](/fr/v1/api/lang/either/isRight) : reconnaître un `Right`.
- [DEither.hasInformation](/fr/v1/api/lang/either/hasInformation) : distinguer une information précise.

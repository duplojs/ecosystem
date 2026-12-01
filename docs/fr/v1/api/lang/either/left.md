---
title: "DEither.left | créer un résultat Left"
description: "DEither.left crée un Left à partir d’une information et d’une valeur facultative."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "right"
  link: "/fr/v1/api/lang/either/right"
next:
  text: "result"
  link: "/fr/v1/api/lang/either/result"
---

# left

Crée un `Left` à partir d’une information et d’une valeur facultative.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/left.ts-->
```

## Syntaxe

```ts
export function left<
	GenericInformation extends string,
	const GenericValue extends unknown = undefined,
>(
	information: GenericInformation,
	value?: GenericValue,
): Left<GenericInformation, GenericValue>;
```

## Paramètres

- `information` : chaîne qui identifie le résultat.
- `value` : valeur facultative associée au résultat.

## Valeur de retour

Retourne un `Left` contenant l’information et la valeur fournies. Sans valeur, il contient `undefined`. Les types de l’information et de la valeur sont conservés, y compris les types littéraux.

## Voir aussi

- [DEither.right](/fr/v1/api/lang/either/right) : créer un résultat `Right`.
- [DEither.isLeft](/fr/v1/api/lang/either/isLeft) : vérifier si un résultat est un `Left`.
- [DEither.unwrapLeft](/fr/v1/api/lang/either/unwrapLeft) : récupérer la valeur d’un `Left`.

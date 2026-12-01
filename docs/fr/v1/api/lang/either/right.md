---
title: "DEither.right | créer un résultat Right"
description: "DEither.right crée un Right à partir d'une information et d'une valeur facultative."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Either"
  link: "/fr/v1/api/lang/either/"
next:
  text: "left"
  link: "/fr/v1/api/lang/either/left"
---

# right

Crée un `Right` à partir d’une information et d’une valeur facultative.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/right.ts-->
```

## Syntaxe

```ts
export function right<
	GenericInformation extends string,
	const GenericValue extends unknown = undefined,
>(
	information: GenericInformation,
	value?: GenericValue,
): Right<
	GenericInformation,
	GenericValue
>;
```

## Paramètres

- `information` : chaîne qui identifie le résultat.
- `value` : valeur facultative associée au résultat.

## Valeur de retour

Retourne un `Right` contenant l’information et la valeur fournies.

Les types de l’information et de la valeur sont conservés, y compris les types littéraux.

Si aucune valeur n’est fournie, le `Right` contient `undefined`.

## Voir aussi

- [DEither.left](/fr/v1/api/lang/either/left) : créer un `Left` avec une information et une valeur facultative.
- [DEither.isRight](/fr/v1/api/lang/either/isRight) : vérifier si un résultat est un `Right`.
- [DEither.unwrapRight](/fr/v1/api/lang/either/unwrapRight) : récupérer la valeur d’un `Right`.

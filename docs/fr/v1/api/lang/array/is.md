---
title: "DArray.is - Référence API Array"
description: "DArray.is vérifie si une valeur est un tableau et affine son type."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "length"
  link: "/fr/v1/api/lang/array/length"
next:
  text: "isLastIndex"
  link: "/fr/v1/api/lang/array/isLastIndex"
---

# is

`DArray.is` vérifie si une valeur est un tableau et affine son type.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/is.ts-->
```

## Syntaxe

```ts
export function is<
	GenericValue extends unknown,
>(
	value: GenericValue,
): value is IsOutput<GenericValue>;
```

Le type interne `IsOutput` extrait les membres tableaux de l’entrée lorsqu’ils existent. Sinon, il intersecte l’entrée avec `readonly unknown[]`.

## Paramètres

- `value` : valeur à vérifier.

## Valeur de retour

Retourne `true` si `value instanceof Array`. Dans la branche réussie, les membres de l’union qui sont des tableaux sont conservés. Si aucun membre tableau ne peut être extrait, le type est intersecté avec `readonly unknown[]`. Les éléments ne sont pas vérifiés.

## Voir aussi

- [DArray.every](/fr/v1/api/lang/array/every) : vérifier les éléments.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier une longueur minimale.

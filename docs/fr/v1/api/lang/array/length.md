---
title: "DArray.length - Référence API Array"
description: "DArray.length retourne la longueur d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "last"
  link: "/fr/v1/api/lang/array/last"
next:
  text: "is"
  link: "/fr/v1/api/lang/array/is"
---

# length

`DArray.length` retourne la longueur d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/length.ts-->
```

## Syntaxe

```ts
export function length<
	const GenericArray extends readonly unknown[],
>(
	array: GenericArray,
): LengthOutput<GenericArray>;
```

## Paramètres

- `array` : tableau dont la longueur est lue.

## Valeur de retour

Retourne le nombre d’éléments du tableau, y compris `0` pour un tableau vide. La fonction peut être passée directement à un `pipe`.

Le type interne `LengthOutput` est un `number` portant la contrainte `DNumber.Positive`, qui inclut zéro. Il reprend aussi les bornes minimale et maximale connues du tableau sous forme de contraintes numériques. Un tuple de longueur fixe fournit ces deux bornes, mais le retour n’est pas typé comme un nombre littéral. Ces contraintes décrivent des garanties de type, sans ajouter de validation à la lecture.

## Voir aussi

- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier une longueur minimale.
- [DArray.maxElements](/fr/v1/api/lang/array/maxElements) : vérifier une longueur maximale.
- [DArray.lengthEqual](/fr/v1/api/lang/array/lengthEqual) : vérifier une longueur exacte.

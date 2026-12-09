---
title: "DNumber.sum - Référence API Number"
description: "DNumber.sum additionne les nombres d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isSafe"
  link: "/fr/v1/api/lang/number/isSafe"
next:
  text: "min"
  link: "/fr/v1/api/lang/number/min"
---

# sum

`DNumber.sum` additionne les nombres d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/sum.ts-->
```

## Syntaxe

```ts
export function sum<
	GenericValues extends readonly number[],
>(
	values: GenericValues,
): number;
```

## Paramètres

- `values` : tableau de nombres éventuellement vide, en lecture seule ou mutable.

## Valeur de retour

Retourne la somme sous forme de `number`. Pour un tableau vide, retourne `0`. Le type de retour ne calcule pas de littéral ni de contrainte numérique à partir des éléments.

L’addition suit les règles des nombres JavaScript, notamment leur précision en virgule flottante.

## Voir aussi

- [DNumber.min](/fr/v1/api/lang/number/min) : trouver le plus petit nombre d’un tableau non vide.

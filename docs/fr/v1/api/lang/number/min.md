---
title: "DNumber.min - Référence API Number"
description: "DNumber.min retourne le plus petit nombre d’un tableau non vide avec Math.min."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "sum"
  link: "/fr/v1/api/lang/number/sum"
next:
  text: "minOf"
  link: "/fr/v1/api/lang/number/minOf"
---

# min

`DNumber.min` retourne le plus petit nombre d’un tableau non vide avec `Math.min`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/min.ts-->
```

## Syntaxe

```ts
export function min<
	GenericValues extends readonly number[],
>(
	values: GenericValues & DArray.RequireAtLeastElements<GenericValues, 1>,
): number;
```

## Paramètres

- `values` : tableau de nombres dont le type garantit au moins un élément, en lecture seule ou mutable.

## Valeur de retour

Retourne le plus petit nombre sous forme de `number`. Le type de retour ne conserve pas les contraintes numériques des éléments ni leur type littéral.

La présence d’au moins un élément est exigée par TypeScript. Un tableau `number[]` ne suffit donc pas à lui seul, car il peut être vide. Utiliser un tuple non vide ou établir une contrainte de longueur au préalable.

## Points d’attention

`min` transmet les éléments à `Math.min` par expansion. Pour un grand tableau, cette expansion peut dépasser la limite d’arguments du moteur JavaScript. [`DNumber.minOf`](/fr/v1/api/lang/number/minOf) effectue un parcours sans cette expansion.

Comme `Math.min`, la fonction retourne `NaN` si un élément vaut `NaN`. Elle distingue les zéros signés et privilégie `-0` quand les deux sont présents.

## Voir aussi

- [DNumber.minOf](/fr/v1/api/lang/number/minOf) : calculer le même extrême par parcours.
- [DNumber.max](/fr/v1/api/lang/number/max) : obtenir le plus grand nombre.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier une longueur minimale et établir cette garantie.

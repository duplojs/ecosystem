---
title: "DNumber.max | référence API Number"
description: "DNumber.max retourne le plus grand nombre d’un tableau non vide avec Math.max."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "minOf"
  link: "/fr/v1/api/lang/number/minOf"
next:
  text: "maxOf"
  link: "/fr/v1/api/lang/number/maxOf"
---

# max

`DNumber.max` retourne le plus grand nombre d’un tableau non vide avec `Math.max`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/max.ts-->
```

## Syntaxe

```ts
export function max<
	GenericValues extends readonly number[],
>(
	values: GenericValues & DArray.RequireAtLeastElements<GenericValues, 1>,
): number;
```

## Paramètres

- `values` : tableau de nombres dont le type garantit au moins un élément, en lecture seule ou mutable.

## Valeur de retour

Retourne le plus grand nombre sous forme de `number`. Le type de retour ne conserve pas les contraintes numériques des éléments ni leur type littéral.

La présence d’au moins un élément est exigée par TypeScript. Un tableau `number[]` ne suffit donc pas à lui seul, car il peut être vide. Utiliser un tuple non vide ou établir une contrainte de longueur au préalable.

## Points d’attention

`max` transmet les éléments à `Math.max` par expansion. Pour un grand tableau, cette expansion peut dépasser la limite d’arguments du moteur JavaScript. [`DNumber.maxOf`](/fr/v1/api/lang/number/maxOf) effectue un parcours sans cette expansion.

Comme `Math.max`, la fonction retourne `NaN` si un élément vaut `NaN`. Elle distingue les zéros signés et privilégie `+0` quand les deux sont présents.

## Voir aussi

- [DNumber.maxOf](/fr/v1/api/lang/number/maxOf) : calculer le même extrême par parcours.
- [DNumber.min](/fr/v1/api/lang/number/min) : obtenir le plus petit nombre.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier une longueur minimale et établir cette garantie.

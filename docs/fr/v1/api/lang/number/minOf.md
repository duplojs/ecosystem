---
title: "DNumber.minOf - Référence API Number"
description: "DNumber.minOf recherche le plus petit nombre d’un tableau non vide en parcourant ses éléments."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "min"
  link: "/fr/v1/api/lang/number/min"
next:
  text: "max"
  link: "/fr/v1/api/lang/number/max"
---

# minOf

`DNumber.minOf` recherche le plus petit nombre d’un tableau non vide en parcourant ses éléments.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/minOf.ts-->
```

## Syntaxe

```ts
export function minOf<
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

`minOf` parcourt les éléments sans les transmettre comme arguments à une fonction. Il convient aux grands tableaux pour lesquels l’expansion des arguments de [`DNumber.min`](/fr/v1/api/lang/number/min) peut dépasser la limite du moteur JavaScript.

Le parcours initialise le résultat avec le premier élément, puis compare les suivants avec `<`. Si le premier élément est `NaN`, le résultat est `NaN`. Un `NaN` rencontré ensuite est ignoré. Les zéros de signes différents sont considérés égaux et le premier rencontré est conservé.

## Voir aussi

- [DNumber.min](/fr/v1/api/lang/number/min) : calculer le même extrême par expansion vers Math.min.
- [DNumber.max](/fr/v1/api/lang/number/max) : obtenir le plus grand nombre.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier une longueur minimale et établir cette garantie.

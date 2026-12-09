---
title: "DNumber.isMultipleOf - Référence API Number"
description: "DNumber.isMultipleOf vérifie qu’un nombre est un multiple d’une valeur donnée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isOdd"
  link: "/fr/v1/api/lang/number/isOdd"
next:
  text: "isSafe"
  link: "/fr/v1/api/lang/number/isSafe"
---

# isMultipleOf

`DNumber.isMultipleOf` vérifie qu’un nombre est un multiple d’une valeur donnée.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isMultipleOf/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function isMultipleOf<
	GenericValue extends number,
	const GenericMultiple extends number,
>(
	multiple: GenericMultiple & RequireApplyMultiplyOf<GenericMultiple>,
): (
	value: GenericValue,
) => value is GenericValue & MultipleOf<GenericMultiple>;
```

### Signature curifiée avec prédicat booléen

```ts
export function isMultipleOf<
	GenericValue extends number,
	const GenericMultiple extends number,
>(
	multiple: GenericMultiple & RequireApplyMultiplyOfBoolean<GenericMultiple>,
): (
	value: GenericValue,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function isMultipleOf<
	GenericValue extends number,
	const GenericMultiple extends number,
>(
	value: GenericValue,
	multiple: GenericMultiple & RequireApplyMultiplyOf<GenericMultiple>,
): value is GenericValue & MultipleOf<GenericMultiple>;
```

### Signature directe avec prédicat booléen

```ts
export function isMultipleOf<
	GenericValue extends number,
	const GenericMultiple extends number,
>(
	value: GenericValue,
	multiple: GenericMultiple & RequireApplyMultiplyOfBoolean<GenericMultiple>,
): boolean;
```

Les types auxiliaires déterminent si le diviseur permet un prédicat de type. Un littéral numérique simple et non contraint produit `MultipleOf<GenericMultiple>`. Un diviseur de type `number` utilise la surcharge booléenne et n’affine pas la valeur.

## Paramètres

- `value` : nombre à vérifier.
- `multiple` : diviseur utilisé pour vérifier le reste.

## Valeur de retour

Retourne `true` si `value % multiple === 0` et `false` sinon. Avec un diviseur littéral, la branche vraie reçoit `MultipleOf` paramétrée par ce diviseur. La forme curifiée retourne une fonction qui effectue la même vérification.

Un diviseur nul ne produit jamais de reste nul. Les nombres fractionnaires sont acceptés si le reste JavaScript vaut exactement zéro, sous réserve de la précision des calculs à virgule flottante.

## Exemples complémentaires

### Composer une vérification

Dans `when`, la forme curifiée vérifie la quantité avant de calculer le nombre de lots. Si la vérification échoue, `when` conserve la quantité initiale.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/isMultipleOf/composition.ts-->
```

## Voir aussi

- [DNumber.isEven](/fr/v1/api/lang/number/isEven) : vérifier un reste nul pour le diviseur deux.
- [DCommon.when](/fr/v1/api/lang/common/when) : choisir un traitement selon un prédicat.

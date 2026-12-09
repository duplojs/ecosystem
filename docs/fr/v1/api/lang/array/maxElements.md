---
title: "DArray.maxElements - Référence API Array"
description: "DArray.maxElements vérifie le nombre maximal d’éléments d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "minElements"
  link: "/fr/v1/api/lang/array/minElements"
next:
  text: "lengthEqual"
  link: "/fr/v1/api/lang/array/lengthEqual"
---

# maxElements

`DArray.maxElements` vérifie le nombre maximal d’éléments d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/maxElements.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function maxElements<
	GenericArray extends readonly unknown[],
	const GenericMax extends number,
>(
	max: GenericMax & RequireApplyMaxElements<GenericArray, GenericMax>,
): (
	array: GenericArray,
) => array is MaxElementsOutput<GenericArray, GenericMax>;
```

### Signature curifiée avec prédicat booléen

```ts
export function maxElements<
	GenericArray extends readonly unknown[],
	const GenericMax extends number,
>(
	max: GenericMax & RequireApplyMaxElementsBoolean<GenericArray, GenericMax>,
): (
	array: GenericArray,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function maxElements<
	GenericArray extends readonly unknown[],
	const GenericMax extends number,
>(
	array: GenericArray,
	max: GenericMax & RequireApplyMaxElements<GenericArray, GenericMax>,
): array is MaxElementsOutput<GenericArray, GenericMax>;
```

### Signature directe avec prédicat booléen

```ts
export function maxElements<
	GenericArray extends readonly unknown[],
	const GenericMax extends number,
>(
	array: GenericArray,
	max: GenericMax & RequireApplyMaxElementsBoolean<GenericArray, GenericMax>,
): boolean;
```

Les types internes `RequireApply...` vérifient la borne et sa compatibilité avec les contraintes connues. Les types `...Output` calculent le type affiné, en tenant compte des contraintes déjà présentes.

## Paramètres

- `array` : tableau à vérifier.
- `max` : nombre maximal d’éléments, borne incluse.

## Valeur de retour

Retourne `true` si le tableau contient au plus `max` éléments, sinon `false`. Avec une borne littérale simple non négative compatible avec les contraintes existantes, la branche réussie porte la garantie `MaxElements`. Le calcul tient compte des garanties déjà établies et conserve un type déjà suffisamment précis. Les contraintes incompatibles sont rejetées statiquement.

Avec une borne de type `number` non littéral, la vérification reste effectuée au runtime, mais le retour est un booléen sans affinement. Ces contraintes sont des informations de type et ne protègent pas le tableau contre une mutation ultérieure.

## Voir aussi

- [DArray.minElements](/fr/v1/api/lang/array/minElements) : établir une borne inférieure.
- [DArray.lengthEqual](/fr/v1/api/lang/array/lengthEqual) : établir une longueur exacte.

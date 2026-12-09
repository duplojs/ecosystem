---
title: "DArray.minElements - Référence API Array"
description: "DArray.minElements vérifie le nombre minimal d’éléments d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "some"
  link: "/fr/v1/api/lang/array/some"
next:
  text: "maxElements"
  link: "/fr/v1/api/lang/array/maxElements"
---

# minElements

`DArray.minElements` vérifie le nombre minimal d’éléments d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/minElements.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function minElements<
	GenericArray extends readonly unknown[],
	const GenericMin extends number,
>(
	min: GenericMin & RequireApplyMinElements<GenericArray, GenericMin>,
): (
	array: GenericArray,
) => array is MinElementsOutput<GenericArray, GenericMin>;
```

### Signature curifiée avec prédicat booléen

```ts
export function minElements<
	GenericArray extends readonly unknown[],
	const GenericMin extends number,
>(
	min: GenericMin & RequireApplyMinElementsBoolean<GenericArray, GenericMin>,
): (
	array: GenericArray,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function minElements<
	GenericArray extends readonly unknown[],
	const GenericMin extends number,
>(
	array: GenericArray,
	min: GenericMin & RequireApplyMinElements<GenericArray, GenericMin>,
): array is MinElementsOutput<GenericArray, GenericMin>;
```

### Signature directe avec prédicat booléen

```ts
export function minElements<
	GenericArray extends readonly unknown[],
	const GenericMin extends number,
>(
	array: GenericArray,
	min: GenericMin & RequireApplyMinElementsBoolean<GenericArray, GenericMin>,
): boolean;
```

Les types internes `RequireApply...` vérifient la borne et sa compatibilité avec les contraintes connues. Les types `...Output` calculent le type affiné, en tenant compte des contraintes déjà présentes.

## Paramètres

- `array` : tableau à vérifier.
- `min` : nombre minimal d’éléments, borne incluse.

## Valeur de retour

Retourne `true` si le tableau contient au moins `min` éléments, sinon `false`. Avec une borne littérale simple non négative compatible avec les contraintes existantes, la branche réussie porte la garantie `MinElements`. Le calcul tient compte des garanties déjà établies et conserve un type déjà suffisamment précis. Les contraintes incompatibles sont rejetées statiquement.

Avec une borne de type `number` non littéral, la vérification reste effectuée au runtime, mais le retour est un booléen sans affinement. Ces contraintes sont des informations de type et ne protègent pas le tableau contre une mutation ultérieure.

## Voir aussi

- [DArray.maxElements](/fr/v1/api/lang/array/maxElements) : établir une borne supérieure.
- [DArray.lengthEqual](/fr/v1/api/lang/array/lengthEqual) : établir une longueur exacte.
- [DArray.first](/fr/v1/api/lang/array/first) : lire le premier élément.

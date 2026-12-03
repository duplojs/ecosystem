---
title: "DArray.lengthEqual | référence API Array"
description: "DArray.lengthEqual vérifie la longueur exacte d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "maxElements"
  link: "/fr/v1/api/lang/array/maxElements"
next:
  text: "concat"
  link: "/fr/v1/api/lang/array/concat"
---

# lengthEqual

`DArray.lengthEqual` vérifie la longueur exacte d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/lengthEqual.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function lengthEqual<
	GenericArray extends readonly unknown[],
	const GenericLength extends number,
>(
	length: GenericLength & RequireApplyLengthEqual<GenericArray, GenericLength>,
): (
	array: GenericArray,
) => array is LengthEqualOutput<GenericArray, GenericLength>;
```

### Signature curifiée avec prédicat booléen

```ts
export function lengthEqual<
	GenericArray extends readonly unknown[],
	const GenericLength extends number,
>(
	length: GenericLength & RequireApplyLengthEqualBoolean<GenericArray, GenericLength>,
): (
	array: GenericArray,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function lengthEqual<
	GenericArray extends readonly unknown[],
	const GenericLength extends number,
>(
	array: GenericArray,
	length: GenericLength & RequireApplyLengthEqual<GenericArray, GenericLength>,
): array is LengthEqualOutput<GenericArray, GenericLength>;
```

### Signature directe avec prédicat booléen

```ts
export function lengthEqual<
	GenericArray extends readonly unknown[],
	const GenericLength extends number,
>(
	array: GenericArray,
	length: GenericLength & RequireApplyLengthEqualBoolean<GenericArray, GenericLength>,
): boolean;
```

Les types internes `RequireApply...` vérifient la borne et sa compatibilité avec les contraintes connues. Les types `...Output` calculent le type affiné, en tenant compte des contraintes déjà présentes.

## Paramètres

- `array` : tableau à vérifier.
- `length` : nombre exact d’éléments attendu.

## Valeur de retour

Retourne `true` si le tableau contient exactement `length` éléments, sinon `false`. Avec une borne littérale simple non négative compatible avec les contraintes existantes, la branche réussie porte la garantie `LengthEqual`. Le calcul tient compte des garanties déjà établies et conserve un type déjà suffisamment précis. Les contraintes incompatibles sont rejetées statiquement.

Avec une borne de type `number` non littéral, la vérification reste effectuée au runtime, mais le retour est un booléen sans affinement. Ces contraintes sont des informations de type et ne protègent pas le tableau contre une mutation ultérieure.

## Voir aussi

- [DArray.minElements](/fr/v1/api/lang/array/minElements) : établir une borne inférieure.
- [DArray.maxElements](/fr/v1/api/lang/array/maxElements) : établir une borne supérieure.
- [DArray.at](/fr/v1/api/lang/array/at) : lire un élément par son index.

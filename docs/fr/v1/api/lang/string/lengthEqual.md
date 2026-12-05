---
title: "DString.lengthEqual | référence API String"
description: "DString.lengthEqual vérifie qu’une chaîne possède exactement la longueur demandée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isNotEmpty"
  link: "/fr/v1/api/lang/string/isNotEmpty"
next:
  text: "minCharacters"
  link: "/fr/v1/api/lang/string/minCharacters"
---

# lengthEqual

`DString.lengthEqual` vérifie qu’une chaîne possède exactement la longueur demandée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/lengthEqual/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function lengthEqual<
	GenericString extends string,
	const GenericLength extends number,
>(
	length: GenericLength & RequireApplyLengthEqual<GenericString, GenericLength>,
): (
	string: GenericString,
) => string is LengthEqualOutput<GenericString, GenericLength>;
```

### Signature curifiée avec prédicat booléen

```ts
export function lengthEqual<
	GenericString extends string,
	const GenericLength extends number,
>(
	length: GenericLength & RequireApplyLengthEqualBoolean<GenericString, GenericLength>,
): (
	string: GenericString,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function lengthEqual<
	GenericString extends string,
	const GenericLength extends number,
>(
	string: GenericString,
	length: GenericLength & RequireApplyLengthEqual<GenericString, GenericLength>,
): string is LengthEqualOutput<GenericString, GenericLength>;
```

### Signature directe avec prédicat booléen

```ts
export function lengthEqual<
	GenericString extends string,
	const GenericLength extends number,
>(
	string: GenericString,
	length: GenericLength & RequireApplyLengthEqualBoolean<GenericString, GenericLength>,
): boolean;
```

Les types auxiliaires des signatures représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, la borne doit être un littéral numérique simple non négatif et compatible avec les contraintes déjà connues. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement. Une incompatibilité connue sur une valeur contrainte peut être refusée à la compilation.

## Paramètres

- `string` : chaîne à vérifier.
- `length` : longueur exacte recherchée.

## Valeur de retour

Retourne `true` lorsque la longueur en unités de code UTF-16 est égale à `length`. Avec une borne littérale compatible, la branche vraie reçoit `LengthEqual` si la garantie n’est pas déjà établie. Les membres incompatibles d’une union peuvent être écartés.

## Exemples complémentaires

### Discriminer une union de longueurs

La branche vraie conserve la chaîne de longueur 4 et affine celle dont la longueur peut aller de 3 à 5. Les chaînes de longueur 2 ou d’au moins 6 caractères sont écartées. La branche `else` conserve les possibilités qui peuvent ne pas mesurer 4 caractères.

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/lengthEqual/discriminate.ts-->
```

## Voir aussi

- [DString.at](/fr/v1/api/lang/string/at) : lire un caractère à un index garanti.

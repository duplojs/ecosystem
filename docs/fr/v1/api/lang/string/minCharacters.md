---
title: "DString.minCharacters - Référence API String"
description: "DString.minCharacters vérifie qu’une chaîne atteint une longueur minimale."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lengthEqual"
  link: "/fr/v1/api/lang/string/lengthEqual"
next:
  text: "maxCharacters"
  link: "/fr/v1/api/lang/string/maxCharacters"
---

# minCharacters

`DString.minCharacters` vérifie qu’une chaîne atteint une longueur minimale.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/minCharacters/index.ts-->
```

Dans le `pipe`, `DCommon.when` applique la lecture uniquement lorsque la longueur minimale est établie. Dans le cas contraire, il conserve la chaîne initiale.

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function minCharacters<
	GenericString extends string,
	const GenericMin extends number,
>(
	min: GenericMin & RequireApplyMinCharacters<GenericString, GenericMin>,
): (
	string: GenericString,
) => string is MinCharactersOutput<GenericString, GenericMin>;
```

### Signature curifiée avec prédicat booléen

```ts
export function minCharacters<
	GenericString extends string,
	const GenericMin extends number,
>(
	min: GenericMin & RequireApplyMinCharactersBoolean<GenericString, GenericMin>,
): (
	string: GenericString,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function minCharacters<
	GenericString extends string,
	const GenericMin extends number,
>(
	string: GenericString,
	min: GenericMin & RequireApplyMinCharacters<GenericString, GenericMin>,
): string is MinCharactersOutput<GenericString, GenericMin>;
```

### Signature directe avec prédicat booléen

```ts
export function minCharacters<
	GenericString extends string,
	const GenericMin extends number,
>(
	string: GenericString,
	min: GenericMin & RequireApplyMinCharactersBoolean<GenericString, GenericMin>,
): boolean;
```

Les types auxiliaires des signatures représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, la borne doit être un littéral numérique simple non négatif et compatible avec les contraintes déjà connues. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement. Une incompatibilité connue sur une valeur contrainte peut être refusée à la compilation.

## Paramètres

- `string` : chaîne à vérifier.
- `min` : longueur minimale incluse.

## Valeur de retour

Retourne `true` si la longueur en unités de code UTF-16 est supérieure ou égale à `min`. Avec une borne littérale compatible, la branche vraie reçoit `MinCharacters` si nécessaire. Une garantie déjà suffisante est conservée et les membres incompatibles d’une union peuvent être écartés.

## Exemples complémentaires

### Combiner longueur minimale et maximale

La première vérification écarte la chaîne de longueur 2 dans la branche vraie et affine celle qui peut mesurer de 3 à 6 caractères. La seconde écarte la chaîne d’au moins 8 caractères. Dans la branche `else`, la chaîne de 3 à 6 caractères reste possible, car elle peut aussi mesurer moins de 4 caractères.

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/minCharacters/discriminate.ts-->
```

## Voir aussi

- [DString.at](/fr/v1/api/lang/string/at) : exploiter une longueur minimale pour lire un caractère.

---
title: "DString.maxCharacters - Référence API String"
description: "DString.maxCharacters vérifie qu’une chaîne ne dépasse pas une longueur maximale."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "minCharacters"
  link: "/fr/v1/api/lang/string/minCharacters"
next:
  text: "isComposedOf"
  link: "/fr/v1/api/lang/string/isComposedOf"
---

# maxCharacters

`DString.maxCharacters` vérifie qu’une chaîne ne dépasse pas une longueur maximale.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/maxCharacters/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function maxCharacters<
	GenericString extends string,
	const GenericMax extends number,
>(
	max: GenericMax & RequireApplyMaxCharacters<GenericString, GenericMax>,
): (
	string: GenericString,
) => string is MaxCharactersOutput<GenericString, GenericMax>;
```

### Signature curifiée avec prédicat booléen

```ts
export function maxCharacters<
	GenericString extends string,
	const GenericMax extends number,
>(
	max: GenericMax & RequireApplyMaxCharactersBoolean<GenericString, GenericMax>,
): (
	string: GenericString,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function maxCharacters<
	GenericString extends string,
	const GenericMax extends number,
>(
	string: GenericString,
	max: GenericMax & RequireApplyMaxCharacters<GenericString, GenericMax>,
): string is MaxCharactersOutput<GenericString, GenericMax>;
```

### Signature directe avec prédicat booléen

```ts
export function maxCharacters<
	GenericString extends string,
	const GenericMax extends number,
>(
	string: GenericString,
	max: GenericMax & RequireApplyMaxCharactersBoolean<GenericString, GenericMax>,
): boolean;
```

Les types auxiliaires des signatures représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, la borne doit être un littéral numérique simple non négatif et compatible avec les contraintes déjà connues. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement. Une incompatibilité connue sur une valeur contrainte peut être refusée à la compilation.

## Paramètres

- `string` : chaîne à vérifier.
- `max` : longueur maximale incluse.

## Valeur de retour

Retourne `true` si la longueur en unités de code UTF-16 est inférieure ou égale à `max`. Avec une borne littérale compatible, la branche vraie reçoit `MaxCharacters` si nécessaire. Les membres d’une union dont la longueur minimale est incompatible peuvent être écartés.

## Exemples complémentaires

### Affiner une union de longueurs

La première vérification écarte les chaînes de longueur 6 et celles d’au moins 8 caractères dans la branche vraie. Elle ajoute une longueur maximale de 4 à la chaîne qui pouvait mesurer de 3 à 6 caractères. La seconde vérification conserve cette dernière et écarte la chaîne de longueur 2. Dans la branche `else`, la chaîne de 3 à 6 caractères reste possible, car elle peut aussi dépasser 4.

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/maxCharacters/discriminate.ts-->
```

## Voir aussi

- [DString.minCharacters](/fr/v1/api/lang/string/minCharacters) : établir une longueur minimale.

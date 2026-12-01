---
title: "DEither.hasInformation | tester les informations d’un résultat"
description: "DEither.hasInformation teste si un résultat porte l’une des informations indiquées et affine son type."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isLeft"
  link: "/fr/v1/api/lang/either/isLeft"
next:
  text: "isSelected"
  link: "/fr/v1/api/lang/either/isSelected"
---

# hasInformation

Teste si un résultat porte l’une des informations indiquées et affine son type.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/hasInformation.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function hasInformation<
	const GenericInput extends Either | DCommon.AnyValue,
	GenericInformation extends(
		GenericInput extends Either
			? GetInformation<GenericInput>
			: never
	),
>(
	information: GenericInformation | GenericInformation[],
): (
	input: GenericInput,
) => input is Extract<
	GenericInput,
	DKind.Kind<typeof informationKind, GenericInformation>
	& DKind.Kind<typeof valueKind>
>;
```

### Signature directe

```ts
export function hasInformation<
	const GenericInput extends Either | DCommon.AnyValue,
	GenericInformation extends(
		GenericInput extends Either
			? GetInformation<GenericInput>
			: never
	),
>(
	input: GenericInput,
	information: GenericInformation | GenericInformation[],
): input is Extract<
	GenericInput,
	DKind.Kind<typeof informationKind, GenericInformation>
	& DKind.Kind<typeof valueKind>
>;
```

Ici, `Either` désigne `Right | Left` et `GetInformation` extrait les informations possibles du type fourni.

## Paramètres

- `input` : résultat ou autre valeur à vérifier.
- `information` : information recherchée ou tableau des informations acceptées. Pour un `Either` connu, les informations doivent appartenir à son type.

## Valeur de retour

Retourne `true` si l’entrée porte une information présente dans `information` et une valeur associée, sinon `false`. Le prédicat affine l’entrée aux variantes portant ces informations, quel que soit leur statut `Right` ou `Left`. Un tableau vide ne sélectionne aucun cas.

La forme curifiée retourne un prédicat à appliquer ensuite à l’entrée, notamment dans un `pipe`.

## Voir aussi

- [DEither.isSelected](/fr/v1/api/lang/either/isSelected) : choisir plusieurs informations avec un sélecteur exhaustif.
- [DEither.whenHasInformation](/fr/v1/api/lang/either/whenHasInformation) : traiter la valeur associée à une information.

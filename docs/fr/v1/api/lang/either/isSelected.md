---
title: "DEither.isSelected | tester une sélection d’informations"
description: "DEither.isSelected teste si l’information d’un résultat est retenue par une sélection et affine son type."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "hasInformation"
  link: "/fr/v1/api/lang/either/hasInformation"
next:
  text: "forwardAssertsSelection"
  link: "/fr/v1/api/lang/either/forwardAssertsSelection"
---

# isSelected

Teste si l’information d’un résultat est retenue par une sélection et affine son type.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/isSelected.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function isSelected<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean
	>,
>(
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): (input: GenericInput) => input is SelectedEither<GenericInput, GenericSelector>;
```

### Signature directe

```ts
export function isSelected<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean
	>,
>(
	input: GenericInput,
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): input is SelectedEither<GenericInput, GenericSelector>;
```

## Paramètres

- `input` : résultat ou autre valeur à vérifier.
- `selector` : objet associant chaque information possible à `true` pour la retenir ou à `false` pour l’exclure. Le type impose toutes les informations possibles et interdit les clés supplémentaires.

## Valeur de retour

Retourne `true` lorsque l’information de l’entrée correspond à une clé dont la valeur est exactement `true`, sinon `false`. Dans la branche vraie, TypeScript conserve les variantes `Either` associées aux clés sélectionnées.

La forme curifiée retourne un prédicat à appliquer ensuite à l’entrée, notamment dans un `pipe`.

## Voir aussi

- [DEither.hasInformation](/fr/v1/api/lang/either/hasInformation) : tester une ou plusieurs informations directement.
- [DEither.forwardAssertsSelection](/fr/v1/api/lang/either/forwardAssertsSelection) : affirmer une sélection ou lever une exception.

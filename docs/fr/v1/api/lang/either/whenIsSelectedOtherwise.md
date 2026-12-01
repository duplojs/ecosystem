---
title: "DEither.whenIsSelectedOtherwise | traiter une sélection ou les autres entrées"
description: "DEither.whenIsSelectedOtherwise applique une callback à la valeur des variantes retenues par une sélection ou une callback de repli à l’entrée entière."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenIsSelected"
  link: "/fr/v1/api/lang/either/whenIsSelected"
next:
  text: "matchInformation"
  link: "/fr/v1/api/lang/either/matchInformation"
---

# whenIsSelectedOtherwise

Applique une callback à la valeur des variantes retenues par une sélection ou une callback de repli à l’entrée entière.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/whenIsSelectedOtherwise.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function whenIsSelectedOtherwise<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean,
	>,
	const GenericOutput extends unknown,
	const GenericOtherwiseOutput extends unknown,
>(
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
	theFunction: (
		value: SelectedValue<GenericInput, GenericSelector>,
	) => GenericOutput,
	otherwiseFunction: (
		value: UnhandledInput<GenericInput, GenericSelector>,
	) => GenericOtherwiseOutput,
): (
	input: GenericInput,
) => (
	| GenericOutput
	| GenericOtherwiseOutput
);
```

### Signature directe

```ts
export function whenIsSelectedOtherwise<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean,
	>,
	const GenericOutput extends unknown,
	const GenericOtherwiseOutput extends unknown,
>(
	input: GenericInput,
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
	theFunction: (
		value: SelectedValue<GenericInput, GenericSelector>,
	) => GenericOutput,
	otherwiseFunction: (
		value: UnhandledInput<GenericInput, GenericSelector>,
	) => GenericOtherwiseOutput,
): (
	| GenericOutput
	| GenericOtherwiseOutput
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `selector` : objet associant chaque information possible à `true` ou `false`. Le type impose toutes les informations et interdit les clés supplémentaires. Un booléen indéterminé peut sélectionner la variante à l’exécution.
- `theFunction` : callback appelée avec la valeur contenue dans un résultat dont l’information est associée à `true`. TypeScript déduit le type de cette valeur à partir de `input`.
- `otherwiseFunction` : callback appelée avec l’entrée entière si elle ne correspond pas, y compris si elle n’est pas un `Either`.

## Valeur de retour

Si l’entrée est un résultat dont l’information est associée à `true`, retourne le résultat de `theFunction`. Sinon, retourne celui de `otherwiseFunction`.

Le type de retour réunit les résultats possibles des deux callbacks. Si une valeur du sélecteur est de type `boolean`, le cas correspondant reste possible dans les deux branches.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.whenIsSelected](/fr/v1/api/lang/either/whenIsSelected) : transmettre les autres entrées sans branche de repli.

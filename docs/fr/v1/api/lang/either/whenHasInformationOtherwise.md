---
title: "DEither.whenHasInformationOtherwise | traiter certaines informations ou les autres entrées"
description: "DEither.whenHasInformationOtherwise applique une callback à la valeur des résultats portant une information choisie ou une callback de repli à l’entrée entière."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenHasInformation"
  link: "/fr/v1/api/lang/either/whenHasInformation"
next:
  text: "whenIsSelected"
  link: "/fr/v1/api/lang/either/whenIsSelected"
---

# whenHasInformationOtherwise

Applique une callback à la valeur des résultats portant une information choisie ou une callback de repli à l’entrée entière.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/whenHasInformationOtherwise.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function whenHasInformationOtherwise<
	const GenericInput extends Either | DCommon.AnyValue,
	GenericInformation extends GetInformation<Extract<GenericInput, Either>>,
	const GenericOutput extends unknown,
	const GenericOtherwiseOutput extends unknown,
>(
	information: GenericInformation | readonly GenericInformation[],
	theFunction: (
		value: SelectedValue<GenericInput, GenericInformation>,
	) => GenericOutput,
	otherwiseFunction: (
		value: UnhandledInput<GenericInput, GenericInformation>,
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
export function whenHasInformationOtherwise<
	const GenericInput extends Either | DCommon.AnyValue,
	GenericInformation extends GetInformation<Extract<GenericInput, Either>>,
	const GenericOutput extends unknown,
	const GenericOtherwiseOutput extends unknown,
>(
	input: GenericInput,
	information: GenericInformation | readonly GenericInformation[],
	theFunction: (
		value: SelectedValue<GenericInput, GenericInformation>,
	) => GenericOutput,
	otherwiseFunction: (
		value: UnhandledInput<GenericInput, GenericInformation>,
	) => GenericOtherwiseOutput,
): (
	| GenericOutput
	| GenericOtherwiseOutput
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `information` : information ou tableau d’informations à cibler parmi celles du type de l’entrée. Le statut `Right` ou `Left` ne modifie pas la sélection.
- `theFunction` : callback appelée avec la valeur contenue dans un résultat portant l’une des informations choisies. TypeScript déduit le type de cette valeur à partir de `input`.
- `otherwiseFunction` : callback appelée avec l’entrée entière si elle ne correspond pas, y compris si elle n’est pas un `Either`.

## Valeur de retour

Si l’entrée est un résultat portant l’une des informations choisies, retourne le résultat de `theFunction`. Sinon, retourne celui de `otherwiseFunction`.

Le type de retour réunit les résultats possibles des deux callbacks.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.whenHasInformation](/fr/v1/api/lang/either/whenHasInformation) : transmettre les autres entrées sans branche de repli.

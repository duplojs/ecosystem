---
title: "DEither.whenHasInformation | traiter certaines informations"
description: "DEither.whenHasInformation applique une callback à la valeur des résultats portant une information choisie et transmet les autres entrées inchangées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenIsLeftOtherwise"
  link: "/fr/v1/api/lang/either/whenIsLeftOtherwise"
next:
  text: "whenHasInformationOtherwise"
  link: "/fr/v1/api/lang/either/whenHasInformationOtherwise"
---

# whenHasInformation

Applique une callback à la valeur des résultats portant une information choisie et transmet les autres entrées inchangées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/whenHasInformation.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function whenHasInformation<
	const GenericInput extends Either | DCommon.AnyValue,
	GenericInformation extends GetInformation<Extract<GenericInput, Either>>,
	const GenericOutput extends unknown,
>(
	information: GenericInformation | readonly GenericInformation[],
	theFunction: (
		value: SelectedValue<GenericInput, GenericInformation>,
	) => GenericOutput,
): (
	input: GenericInput,
) => (
	| GenericOutput
	| UnhandledInput<GenericInput, GenericInformation>
);
```

### Signature directe

```ts
export function whenHasInformation<
	const GenericInput extends Either | DCommon.AnyValue,
	GenericInformation extends GetInformation<Extract<GenericInput, Either>>,
	const GenericOutput extends unknown,
>(
	input: GenericInput,
	information: GenericInformation | readonly GenericInformation[],
	theFunction: (
		value: SelectedValue<GenericInput, GenericInformation>,
	) => GenericOutput,
): (
	| GenericOutput
	| UnhandledInput<GenericInput, GenericInformation>
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `information` : information ou tableau d’informations à cibler parmi celles du type de l’entrée. Le statut `Right` ou `Left` ne modifie pas la sélection.
- `theFunction` : callback appelée avec la valeur contenue dans un résultat portant l’une des informations choisies. TypeScript déduit le type de cette valeur à partir de `input`.

## Valeur de retour

Si l’entrée est un résultat portant l’une des informations choisies, retourne le résultat de `theFunction`. Sinon, retourne l’entrée inchangée.

Le type de retour réunit le résultat de la callback et les cas qui ne sont pas traités.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.whenHasInformationOtherwise](/fr/v1/api/lang/either/whenHasInformationOtherwise) : traiter les autres cas avec un repli.

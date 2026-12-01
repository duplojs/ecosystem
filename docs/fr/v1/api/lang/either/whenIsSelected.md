---
title: "DEither.whenIsSelected | traiter une sélection"
description: "DEither.whenIsSelected applique une callback à la valeur des variantes retenues par une sélection et transmet les autres entrées inchangées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenHasInformationOtherwise"
  link: "/fr/v1/api/lang/either/whenHasInformationOtherwise"
next:
  text: "whenIsSelectedOtherwise"
  link: "/fr/v1/api/lang/either/whenIsSelectedOtherwise"
---

# whenIsSelected

Applique une callback à la valeur des variantes retenues par une sélection et transmet les autres entrées inchangées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/whenIsSelected.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function whenIsSelected<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean,
	>,
	const GenericOutput extends unknown,
>(
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
	theFunction: (
		value: SelectedValue<GenericInput, GenericSelector>,
	) => GenericOutput,
): (
	input: GenericInput,
) => (
	| GenericOutput
	| UnhandledInput<GenericInput, GenericSelector>
);
```

### Signature directe

```ts
export function whenIsSelected<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean,
	>,
	const GenericOutput extends unknown,
>(
	input: GenericInput,
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
	theFunction: (
		value: SelectedValue<GenericInput, GenericSelector>,
	) => GenericOutput,
): (
	| GenericOutput
	| UnhandledInput<GenericInput, GenericSelector>
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `selector` : objet associant chaque information possible à `true` ou `false`. Le type impose toutes les informations et interdit les clés supplémentaires. Un booléen indéterminé peut sélectionner la variante à l’exécution.
- `theFunction` : callback appelée avec la valeur contenue dans un résultat dont l’information est associée à `true`. TypeScript déduit le type de cette valeur à partir de `input`.

## Valeur de retour

Si l’entrée est un résultat dont l’information est associée à `true`, retourne le résultat de `theFunction`. Sinon, retourne l’entrée inchangée.

Le type de retour réunit le résultat de la callback et les cas qui ne sont pas traités. Si une valeur du sélecteur est de type `boolean`, le cas correspondant reste possible dans les deux branches.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.whenIsSelectedOtherwise](/fr/v1/api/lang/either/whenIsSelectedOtherwise) : traiter les autres cas avec un repli.

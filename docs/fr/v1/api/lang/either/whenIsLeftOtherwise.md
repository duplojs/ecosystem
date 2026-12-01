---
title: "DEither.whenIsLeftOtherwise | traiter un Left ou une autre entrée"
description: "DEither.whenIsLeftOtherwise applique une callback à la valeur d’un `Left` ou une callback de repli à l’entrée entière."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenIsLeft"
  link: "/fr/v1/api/lang/either/whenIsLeft"
next:
  text: "whenHasInformation"
  link: "/fr/v1/api/lang/either/whenHasInformation"
---

# whenIsLeftOtherwise

Applique une callback à la valeur d’un `Left` ou une callback de repli à l’entrée entière.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/whenIsLeftOtherwise.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function whenIsLeftOtherwise<
	const GenericInput extends unknown,
	const GenericOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
	const GenericOtherwiseOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
>(
	theFunction: (
		value: GetValue<Extract<GenericInput, Left>>,
	) => GenericOutput,
	otherwiseFunction: (
		value: Exclude<GenericInput, Left>,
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
export function whenIsLeftOtherwise<
	const GenericInput extends unknown,
	const GenericOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
	const GenericOtherwiseOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
>(
	input: GenericInput,
	theFunction: (
		value: GetValue<Extract<GenericInput, Left>>,
	) => GenericOutput,
	otherwiseFunction: (
		value: Exclude<GenericInput, Left>,
	) => GenericOtherwiseOutput,
): (
	| GenericOutput
	| GenericOtherwiseOutput
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `theFunction` : callback appelée avec la valeur contenue dans un `Left`. TypeScript déduit le type de cette valeur à partir de `input`.
- `otherwiseFunction` : callback appelée avec l’entrée entière si elle ne correspond pas, y compris si elle n’est pas un `Either`.

## Valeur de retour

Si l’entrée est un `Left`, retourne le résultat de `theFunction`. Sinon, retourne celui de `otherwiseFunction`.

Le type de retour réunit les résultats possibles des deux callbacks.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.whenIsLeft](/fr/v1/api/lang/either/whenIsLeft) : transmettre les autres entrées sans branche de repli.

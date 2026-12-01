---
title: "DEither.whenIsRightOtherwise | traiter un Right ou une autre entrée"
description: "DEither.whenIsRightOtherwise applique une callback à la valeur d’un `Right` ou une callback de repli à l’entrée entière."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenIsRight"
  link: "/fr/v1/api/lang/either/whenIsRight"
next:
  text: "whenIsLeft"
  link: "/fr/v1/api/lang/either/whenIsLeft"
---

# whenIsRightOtherwise

Applique une callback à la valeur d’un `Right` ou une callback de repli à l’entrée entière.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/whenIsRightOtherwise.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function whenIsRightOtherwise<
	const GenericInput extends unknown,
	const GenericOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
	const GenericOtherwiseOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
>(
	theFunction: (
		value: GetValue<Extract<GenericInput, Right>>,
	) => GenericOutput,
	otherwiseFunction: (
		value: Exclude<GenericInput, Right>,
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
export function whenIsRightOtherwise<
	const GenericInput extends unknown,
	const GenericOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
	const GenericOtherwiseOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
>(
	input: GenericInput,
	theFunction: (
		value: GetValue<Extract<GenericInput, Right>>,
	) => GenericOutput,
	otherwiseFunction: (
		value: Exclude<GenericInput, Right>,
	) => GenericOtherwiseOutput,
): (
	| GenericOutput
	| GenericOtherwiseOutput
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `theFunction` : callback appelée avec la valeur contenue dans un `Right`. TypeScript déduit le type de cette valeur à partir de `input`.
- `otherwiseFunction` : callback appelée avec l’entrée entière si elle ne correspond pas, y compris si elle n’est pas un `Either`.

## Valeur de retour

Si l’entrée est un `Right`, retourne le résultat de `theFunction`. Sinon, retourne celui de `otherwiseFunction`.

Le type de retour réunit les résultats possibles des deux callbacks.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.whenIsRight](/fr/v1/api/lang/either/whenIsRight) : transmettre les autres entrées sans branche de repli.

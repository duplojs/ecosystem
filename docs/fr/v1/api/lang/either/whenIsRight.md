---
title: "DEither.whenIsRight - Référence API Either"
description: "DEither.whenIsRight applique une callback à la valeur d’un Right et transmet les autres entrées inchangées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "forwardAssertsSelection"
  link: "/fr/v1/api/lang/either/forwardAssertsSelection"
next:
  text: "whenIsRightOtherwise"
  link: "/fr/v1/api/lang/either/whenIsRightOtherwise"
---

# whenIsRight

Applique une callback à la valeur d’un `Right` et transmet les autres entrées inchangées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/whenIsRight.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function whenIsRight<
	const GenericInput extends unknown,
	const GenericOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
>(
	theFunction: (
		value: GetValue<Extract<GenericInput, Right>>,
	) => GenericOutput,
): (
	input: GenericInput,
) => (
	| GenericOutput
	| Exclude<GenericInput, Right>
);
```

### Signature directe

```ts
export function whenIsRight<
	const GenericInput extends unknown,
	const GenericOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
>(
	input: GenericInput,
	theFunction: (
		value: GetValue<Extract<GenericInput, Right>>,
	) => GenericOutput,
): (
	| GenericOutput
	| Exclude<GenericInput, Right>
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `theFunction` : callback appelée avec la valeur contenue dans un `Right`. TypeScript déduit le type de cette valeur à partir de `input`.

## Valeur de retour

Si l’entrée est un `Right`, retourne le résultat de `theFunction`. Sinon, retourne l’entrée inchangée.

Le type de retour réunit le résultat de la callback et les cas qui ne sont pas traités.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.whenIsRightOtherwise](/fr/v1/api/lang/either/whenIsRightOtherwise) : traiter les autres cas avec un repli.

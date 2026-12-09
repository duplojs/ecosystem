---
title: "DEither.whenIsLeft - Référence API Either"
description: "DEither.whenIsLeft applique une callback à la valeur d’un Left et transmet les autres entrées inchangées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenIsRightOtherwise"
  link: "/fr/v1/api/lang/either/whenIsRightOtherwise"
next:
  text: "whenIsLeftOtherwise"
  link: "/fr/v1/api/lang/either/whenIsLeftOtherwise"
---

# whenIsLeft

Applique une callback à la valeur d’un `Left` et transmet les autres entrées inchangées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/whenIsLeft.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function whenIsLeft<
	const GenericInput extends unknown,
	const GenericOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
>(
	theFunction: (
		value: GetValue<Extract<GenericInput, Left>>,
	) => GenericOutput,
): (
	input: GenericInput,
) => (
	| GenericOutput
	| Exclude<GenericInput, Left>
);
```

### Signature directe

```ts
export function whenIsLeft<
	const GenericInput extends unknown,
	const GenericOutput extends DCommon.AnyValue | DCommon.EscapeVoid,
>(
	input: GenericInput,
	theFunction: (
		value: GetValue<Extract<GenericInput, Left>>,
	) => GenericOutput,
): (
	| GenericOutput
	| Exclude<GenericInput, Left>
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `theFunction` : callback appelée avec la valeur contenue dans un `Left`. TypeScript déduit le type de cette valeur à partir de `input`.

## Valeur de retour

Si l’entrée est un `Left`, retourne le résultat de `theFunction`. Sinon, retourne l’entrée inchangée.

Le type de retour réunit le résultat de la callback et les cas qui ne sont pas traités.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.whenIsLeftOtherwise](/fr/v1/api/lang/either/whenIsLeftOtherwise) : traiter les autres cas avec un repli.

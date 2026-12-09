---
title: "DCommon.whenElse | référence API Common"
description: "DCommon.whenElse : choisit une transformation selon le résultat d’un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenNot"
  link: "/fr/v1/api/lang/common/whenNot"
next:
  text: "loop"
  link: "/fr/v1/api/lang/common/loop"
---

# whenElse

`DCommon.whenElse` choisit une transformation selon le résultat d’un prédicat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/whenElse.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function whenElse<
	GenericInput extends AnyValue,
	GenericPredicatedInput extends GenericInput,
	GenericOutput1 extends AnyValue | EscapeVoid,
	GenericOutput2 extends AnyValue | EscapeVoid,
>(
	predicate: (input: GenericInput) => input is GenericPredicatedInput,
	thenFunction: (predicatedInput: Extract<GenericInput, GenericPredicatedInput>) => GenericOutput1,
	elseFunction: (excludedInput: Exclude<GenericInput, GenericPredicatedInput>) => GenericOutput2,
): (input: GenericInput) => BreakGenericLink<GenericOutput1> | BreakGenericLink<GenericOutput2>;
```
### Signature curifiée avec prédicat booléen

```ts
export function whenElse<
	GenericInput extends AnyValue,
	GenericOutput1 extends AnyValue | EscapeVoid,
	GenericOutput2 extends AnyValue | EscapeVoid,
>(
	predicate: (input: GenericInput) => boolean,
	thenFunction: (input: GenericInput) => GenericOutput1,
	elseFunction: (input: GenericInput) => GenericOutput2,
): (input: GenericInput) =>
	| GenericOutput1
	| GenericOutput2;
```
### Signature directe avec prédicat de type

```ts
export function whenElse<
	GenericInput extends AnyValue,
	GenericPredicatedInput extends GenericInput,
	GenericOutput1 extends AnyValue | EscapeVoid,
	GenericOutput2 extends AnyValue | EscapeVoid,
>(
	input: GenericInput,
	predicate: (input: GenericInput) => input is GenericPredicatedInput,
	thenFunction: (predicatedInput: Extract<GenericInput, GenericPredicatedInput>) => GenericOutput1,
	elseFunction: (excludedInput: Exclude<GenericInput, GenericPredicatedInput>) => GenericOutput2,
): GenericOutput1 | GenericOutput2;
```
### Signature directe avec prédicat booléen

```ts
export function whenElse<
	GenericInput extends AnyValue,
	GenericOutput1 extends AnyValue | EscapeVoid,
	GenericOutput2 extends AnyValue | EscapeVoid,
>(
	input: GenericInput,
	predicate: (input: GenericInput) => boolean,
	thenFunction: (input: GenericInput) => GenericOutput1,
	elseFunction: (input: GenericInput) => GenericOutput2,
): BreakGenericLink<GenericOutput1> | BreakGenericLink<GenericOutput2>;
```

## Paramètres

- `input` : valeur à examiner.
- `predicate` : prédicat appliqué à la valeur.
- `thenFunction` : transformation appelée si le prédicat réussit.
- `elseFunction` : transformation appelée si le prédicat échoue.

## Valeur de retour

Retourne le résultat de la branche choisie. Avec un prédicat de type, la première transformation reçoit la partie acceptée et la seconde la partie exclue. Avec un prédicat booléen, les deux reçoivent le type d’entrée complet. Le retour est l’union des résultats possibles.

## Points d’attention

Une seule transformation est exécutée. La forme curifiée configure les trois fonctions avant de recevoir l’entrée. Les types auxiliaires des signatures contrôlent les valeurs acceptées et l’inférence.

## Voir aussi

- [DCommon.when](/fr/v1/api/lang/common/when) : conserver l’entrée si le test échoue.
- [DCommon.whenNot](/fr/v1/api/lang/common/whenNot) : transformer uniquement si le test échoue.

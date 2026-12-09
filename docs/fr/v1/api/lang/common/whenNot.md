---
title: "DCommon.whenNot | référence API Common"
description: "DCommon.whenNot : applique une transformation lorsque le prédicat refuse la valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "when"
  link: "/fr/v1/api/lang/common/when"
next:
  text: "whenElse"
  link: "/fr/v1/api/lang/common/whenElse"
---

# whenNot

`DCommon.whenNot` applique une transformation lorsque le prédicat refuse la valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/whenNot.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function whenNot<
	GenericInput extends AnyValue,
	GenericPredicatedInput extends GenericInput,
	GenericOutput extends AnyValue | EscapeVoid,
	GenericPredicate extends unknown = (input: BreakGenericLink<GenericInput>) => input is GenericPredicatedInput,
>(
	ifFunction: (
		& ((input: BreakGenericLink<GenericInput>) => input is GenericPredicatedInput)
		& FixDeepFunctionInfer<
			(input: BreakGenericLink<GenericInput>) => input is GenericPredicatedInput,
			GenericPredicate
		>
		& IsPredicateOutputCompatible<GenericInput, GenericPredicatedInput, GenericPredicate>
	),
	theFunction: (predicatedInput: ComputeCallbackInput<
		GenericInput,
		GenericPredicate,
		GenericPredicatedInput
	>) => GenericOutput,
): (input: GenericInput) => (
	| GenericOutput
	| BreakGenericLink<GenericPredicatedInput>
);
```

### Signature curifiée avec prédicat booléen

```ts
export function whenNot<
	GenericInput extends AnyValue,
	GenericOutput extends AnyValue | EscapeVoid,
>(
	ifFunction: (input: BreakGenericLink<GenericInput>) => boolean,
	theFunction: (predicatedInput: BreakGenericLink<GenericInput>) => GenericOutput,
): (
	input: GenericInput,
) => (
	| GenericOutput
	| GenericInput
);
```

### Signature directe avec prédicat de type

```ts
export function whenNot<
	GenericInput extends AnyValue,
	GenericPredicatedInput extends GenericInput,
	GenericOutput extends AnyValue | EscapeVoid,
	GenericPredicate extends unknown = (input: BreakGenericLink<GenericInput>) => input is GenericPredicatedInput,
>(
	input: GenericInput,
	ifFunction: (
		& ((input: BreakGenericLink<GenericInput>) => input is GenericPredicatedInput)
		& FixDeepFunctionInfer<
			(input: BreakGenericLink<GenericInput>) => input is GenericPredicatedInput,
			GenericPredicate
		>
		& IsPredicateOutputCompatible<GenericInput, GenericPredicatedInput, GenericPredicate>
	),
	theFunction: (predicatedInput: ComputeCallbackInput<
		GenericInput,
		GenericPredicate,
		GenericPredicatedInput
	>) => GenericOutput,
): (
	| GenericOutput
	| GenericPredicatedInput
);
```

### Signature directe avec prédicat booléen

```ts
export function whenNot<
	GenericInput extends AnyValue,
	GenericOutput extends AnyValue | EscapeVoid,
>(
	input: GenericInput,
	ifFunction: (input: BreakGenericLink<GenericInput>) => boolean,
	theFunction: (predicatedInput: BreakGenericLink<GenericInput>) => GenericOutput,
): (
	| GenericOutput
	| GenericInput
);
```

## Paramètres

- `input` : valeur à examiner.
- `ifFunction` : prédicat appliqué à la valeur.
- `theFunction` : transformation appelée si le prédicat échoue.

## Valeur de retour

Retourne le résultat de la transformation si le prédicat échoue, sinon la valeur d’origine. Avec un prédicat de type compatible, la transformation reçoit la partie exclue et le retour comprend son résultat et la partie acceptée. Avec un prédicat booléen, le callback reçoit le type d’entrée complet et le retour inclut ce type.

## Points d’attention

La forme curifiée configure le prédicat et la transformation avant de recevoir l’entrée. Les types auxiliaires de la signature contrôlent notamment l’inférence et la compatibilité du prédicat.

## Voir aussi

- [DCommon.when](/fr/v1/api/lang/common/when) : transformer lorsque le test réussit.
- [DCommon.whenElse](/fr/v1/api/lang/common/whenElse) : transformer dans les deux cas.

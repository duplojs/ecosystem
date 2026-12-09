---
title: "DCommon.when | référence API Common"
description: "DCommon.when : applique une transformation lorsque le prédicat accepte la valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "forwardAsserts"
  link: "/fr/v1/api/lang/common/forwardAsserts"
next:
  text: "whenNot"
  link: "/fr/v1/api/lang/common/whenNot"
---

# when

`DCommon.when` applique une transformation lorsque le prédicat accepte la valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/when.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function when<
	GenericInput extends AnyValue,
	GenericPredicatedInput extends GenericInput,
	GenericOutput extends AnyValue | EscapeVoid,
>(
	ifFunction: (input: BreakGenericLink<GenericInput>) => input is GenericPredicatedInput,
	theFunction: (predicatedInput: GenericPredicatedInput) => GenericOutput,
): (
	input: GenericInput | GenericPredicatedInput,
) => (
	| GenericOutput
	| Exclude<BreakGenericLink<GenericInput>, GenericPredicatedInput>
);
```
### Signature curifiée avec prédicat booléen

```ts
export function when<
	GenericInput extends AnyValue,
	GenericOutput extends AnyValue | EscapeVoid,
>(
	ifFunction: (input: GenericInput) => boolean,
	theFunction: (predicatedInput: GenericInput) => GenericOutput,
): (
	input: GenericInput,
) => (
	| GenericOutput
	| GenericInput
);
```
### Signature directe avec prédicat de type

```ts
export function when<
	GenericInput extends AnyValue,
	GenericPredicatedInput extends GenericInput,
	GenericOutput extends AnyValue | EscapeVoid,
>(
	input: GenericInput,
	ifFunction: (input: GenericInput) => input is GenericPredicatedInput,
	theFunction: (predicatedInput: GenericPredicatedInput) => GenericOutput,
): (
	| GenericOutput
	| Exclude<GenericInput, GenericPredicatedInput>
);
```
### Signature directe avec prédicat booléen

```ts
export function when<
	GenericInput extends AnyValue,
	GenericOutput extends AnyValue | EscapeVoid,
>(
	input: GenericInput,
	ifFunction: (input: GenericInput) => boolean,
	theFunction: (predicatedInput: GenericInput) => GenericOutput,
): (
	| GenericOutput
	| GenericInput
);
```

## Paramètres

- `input` : valeur à examiner.
- `ifFunction` : prédicat appliqué à la valeur.
- `theFunction` : transformation appelée si le prédicat réussit.

## Valeur de retour

Retourne le résultat de la transformation si le prédicat réussit, sinon la valeur d’origine. Avec un prédicat de type, la transformation reçoit la partie discriminée et le retour comprend son résultat et la partie non discriminée. Avec un prédicat booléen, le callback reçoit le type d’entrée complet et le retour inclut ce type.

## Points d’attention

La forme curifiée configure le prédicat et la transformation avant de recevoir l’entrée. `BreakGenericLink`, `AnyValue` et `EscapeVoid` sont des types auxiliaires employés par les déclarations pour contrôler l’inférence et les valeurs acceptées.

## Voir aussi

- [DCommon.whenNot](/fr/v1/api/lang/common/whenNot) : transformer lorsque le test échoue.
- [DCommon.whenElse](/fr/v1/api/lang/common/whenElse) : choisir entre deux transformations.

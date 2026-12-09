---
title: "DCommon.or | référence API Common"
description: "DCommon.or : combine au moins deux prédicats dont un seul doit accepter la valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "and"
  link: "/fr/v1/api/lang/common/and"
next:
  text: "toCurriedPredicate"
  link: "/fr/v1/api/lang/common/toCurriedPredicate"
---

# or

`DCommon.or` combine au moins deux prédicats dont un seul doit accepter la valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/or.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function or<
	GenericInput extends unknown,
	const GenericPredicateList extends PredicateList<GenericInput>,
>(
	predicateList: GenericPredicateList & IsPredicateOutputCompatible<GenericInput, GenericPredicateList>,
): (input: GenericInput) => input is Extract<
	GenericInput,
	ExtractPredicate<
		GenericPredicateList
	>
>;
```

### Signature curifiée avec prédicat booléen

```ts
export function or<
	GenericInput extends unknown,
>(
	predicateList: readonly [
		(input: GenericInput) => boolean,
		(input: GenericInput) => boolean,
		...((input: GenericInput) => boolean)[],
	],
): (input: GenericInput) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function or<
	GenericInput extends unknown,
	const GenericPredicateList extends PredicateList<GenericInput>,
>(
	input: GenericInput,
	predicateList: GenericPredicateList & IsPredicateOutputCompatible<GenericInput, GenericPredicateList>,
): input is Extract<
	GenericInput,
	ExtractPredicate<
		GenericPredicateList
	>
>;
```

### Signature directe avec prédicat booléen

```ts
export function or<
	GenericInput extends unknown,
>(
	input: GenericInput,
	predicateList: readonly [
		(input: GenericInput) => boolean,
		(input: GenericInput) => boolean,
		...((input: GenericInput) => boolean)[],
	],
): boolean;
```

## Paramètres

- `input` : valeur à tester.
- `predicateList` : tuple d’au moins deux prédicats recevant chacun la valeur d’origine.

## Valeur de retour

Retourne `true` si au moins un prédicat réussit, sinon `false`. Avec des prédicats de type compatibles, la branche positive conserve l’union des types acceptés. La forme curifiée retourne un prédicat.

## Points d’attention

Les prédicats sont exécutés dans l’ordre et l’évaluation s’arrête au premier succès. Les types auxiliaires des signatures calculent et vérifient la compatibilité des garanties. Si la forme booléenne est retenue, aucun affinement n’est promis.

## Voir aussi

- [DCommon.and](/fr/v1/api/lang/common/and) : exiger toutes les conditions.
- [DCommon.isType](/fr/v1/api/lang/common/isType) : discriminer une catégorie de valeur.

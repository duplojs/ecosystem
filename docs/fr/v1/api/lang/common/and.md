---
title: "DCommon.and | référence API Common"
description: "DCommon.and : combine au moins deux prédicats qui doivent tous accepter la même valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "falsy"
  link: "/fr/v1/api/lang/common/falsy"
next:
  text: "or"
  link: "/fr/v1/api/lang/common/or"
---

# and

`DCommon.and` combine au moins deux prédicats qui doivent tous accepter la même valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/and.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function and<
	GenericInput extends unknown,
	const GenericPredicateList extends PredicateList<GenericInput>,
>(
	predicateList: GenericPredicateList & IsPredicateOutputCompatible<GenericInput, GenericPredicateList>,
): (input: GenericInput) => input is ComputeResult<
	GenericInput,
	GenericPredicateList
>;
```

### Signature curifiée avec prédicat booléen

```ts
export function and<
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
export function and<
	GenericInput extends unknown,
	const GenericPredicateList extends PredicateList<GenericInput>,
>(
	input: GenericInput,
	predicateList: GenericPredicateList & IsPredicateOutputCompatible<GenericInput, GenericPredicateList>,
): input is ComputeResult<
	GenericInput,
	GenericPredicateList
>;
```

### Signature directe avec prédicat booléen

```ts
export function and<
	GenericInput extends unknown,
>(
	input: GenericInput,
	predicateList: [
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

Retourne `true` si tous les prédicats réussissent, sinon `false`. Avec des prédicats de type compatibles, la branche positive combine leurs garanties par intersection. La forme curifiée retourne un prédicat.

## Points d’attention

Les prédicats sont exécutés dans l’ordre et l’évaluation s’arrête au premier échec. Les types auxiliaires des signatures calculent et vérifient la compatibilité des garanties. Si la forme booléenne est retenue, aucun affinement n’est promis.

## Voir aussi

- [DCommon.or](/fr/v1/api/lang/common/or) : accepter au moins une condition.
- [DCommon.truthy](/fr/v1/api/lang/common/truthy) : tester la vérité d’une valeur.

---
title: "DCommon.equal | référence API Common"
description: "DCommon.equal : compare une valeur à une valeur primitive ou à une liste de valeurs primitives."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "forwardLog"
  link: "/fr/v1/api/lang/common/forwardLog"
next:
  text: "isType"
  link: "/fr/v1/api/lang/common/isType"
---

# equal

`DCommon.equal` compare une valeur à une valeur primitive ou à une liste de valeurs primitives.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/equal.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function equal<
	GenericInput extends EligibleEqual | object,
	const GenericValue extends (
		| Extract<GenericInput, EligibleEqual>
		| (readonly Extract<GenericInput, EligibleEqual>[])
	),
>(
	value: (
		& GenericValue
		& ExpectValidInput<
			DArray.Coalescing<GenericValue>
		>
		& (
			IsNever<
				ComputeResult<
					GenericInput,
					GenericValue
				>
			> extends true
				? never
				: unknown
		)
	),
): (
	input: GenericInput,
) => input is ComputeResult<
	GenericInput,
	GenericValue
>;
```

### Signature curifiée avec prédicat booléen

```ts
export function equal<
	GenericInput extends EligibleEqual | object,
>(
	value: Extract<BreakGenericLink<GenericInput>, EligibleEqual>
		| Extract<BreakGenericLink<GenericInput>, EligibleEqual>[],
): (
	input: GenericInput,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function equal<
	GenericInput extends EligibleEqual | object,
	const GenericValue extends (
		| Extract<GenericInput, EligibleEqual>
		| (readonly Extract<GenericInput, EligibleEqual>[])
	),
>(
	input: GenericInput,
	value: (
		& GenericValue
		& ExpectValidInput<
			DArray.Coalescing<GenericValue>
		>
		& (
			IsNever<
				ComputeResult<
					GenericInput,
					GenericValue
				>
			> extends true
				? never
				: unknown
		)
	),
): input is ComputeResult<
	GenericInput,
	GenericValue
>;
```

### Signature directe avec prédicat booléen

```ts
export function equal<
	GenericInput extends EligibleEqual | object,
>(
	input: GenericInput,
	value: Extract<BreakGenericLink<GenericInput>, EligibleEqual>
		| Extract<BreakGenericLink<GenericInput>, EligibleEqual>[],
): boolean;
```

## Paramètres

- `input` : valeur à comparer.
- `value` : valeur primitive ou tableau de valeurs primitives à rechercher.

## Valeur de retour

Retourne `true` si la valeur correspond. Avec des valeurs littérales admissibles, le prédicat affine le type dans la branche positive. Les comparaisons plus générales utilisent une surcharge booléenne sans garantie de discrimination. La forme curifiée retourne un prédicat.

## Points d’attention

Une valeur unique est comparée avec `===`. Pour un tableau, la recherche utilise `includes`, qui reconnaît notamment `NaN`. Les types auxiliaires des signatures vérifient les littéraux admissibles et calculent le type discriminé.

## Voir aussi

- [DCommon.or](/fr/v1/api/lang/common/or) : combiner plusieurs prédicats.
- [DCommon.when](/fr/v1/api/lang/common/when) : transformer une valeur correspondant au test.

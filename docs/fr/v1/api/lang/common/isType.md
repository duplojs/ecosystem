---
title: "DCommon.isType | référence API Common"
description: "DCommon.isType : teste une catégorie de valeur et affine son type dans la branche positive."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "equal"
  link: "/fr/v1/api/lang/common/equal"
next:
  text: "instanceOf"
  link: "/fr/v1/api/lang/common/instanceOf"
---

# isType

`DCommon.isType` teste une catégorie de valeur et affine son type dans la branche positive.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/isType.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function isType<
	GenericInput extends AnyValue,
	GenericType extends EligibleType<
		RemoveConstraint<GenericInput>
	>,
>(
	type: GenericType,
): (input: GenericInput) => input is ComputeResult<
	BreakGenericLink<GenericInput>,
	Type[GenericType]
>;
```

### Signature directe

```ts
export function isType<
	GenericInput extends AnyValue,
	GenericType extends EligibleType<
		RemoveConstraint<GenericInput>
	>,
>(
	input: GenericInput,
	type: GenericType,
): input is ComputeResult<
	GenericInput,
	Type[GenericType]
>;
```

## Paramètres

- `input` : valeur à tester.
- `type` : catégorie compatible avec le type de l’entrée.

## Valeur de retour

Retourne un booléen discriminant le type d’entrée. La forme curifiée retourne un prédicat.

## Points d’attention

Les catégories disponibles sont `string`, `number`, `boolean`, `function`, `bigint`, `undefined`, `null`, `symbol`, `object`, `iterable`, `asyncIterable` et `array`. Le test `object` exclut les tableaux et les objets synchroniquement itérables. Les tests d’itérabilité portent sur des objets, même si certaines valeurs primitives sont itérables en JavaScript. Les types auxiliaires des signatures calculent les catégories compatibles et le type résultant.

## Voir aussi

- [DCommon.instanceOf](/fr/v1/api/lang/common/instanceOf) : tester un constructeur.
- [DCommon.when](/fr/v1/api/lang/common/when) : transformer conditionnellement une valeur.

---
title: "DCommon.loopAccumulatorFrom | référence API Common"
description: "DCommon.loopAccumulatorFrom : Prépare le type et la valeur initiale d’un accumulateur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncLoopAccumulator"
  link: "/fr/v1/api/lang/common/asyncLoopAccumulator"
next:
  text: "callThen"
  link: "/fr/v1/api/lang/common/callThen"
---

# loopAccumulatorFrom

`DCommon.loopAccumulatorFrom` prépare une valeur initiale en fixant le type de l’accumulateur d’une boucle. Il permet notamment d’utiliser un objet ou une union comme état.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/loopAccumulatorFrom.ts-->
```

## Syntaxe

```ts
export function loopAccumulatorFrom<
	GenericValue extends AnyValue,
>(
	value: GenericValue,
): LoopAccumulatorFromResult<GenericValue>;
```

## Paramètres

- `value` : valeur initiale compatible avec le type `GenericValue` choisi pour l’état.

## Valeur de retour

Retourne un marqueur contenant la valeur initiale et son type. Les boucles avec accumulateur déballent ce marqueur avant le premier tour. Pour les valeurs primitives fournies directement, leur type littéral est élargi.

## Voir aussi

- [DCommon.loopAccumulator](/fr/v1/api/lang/common/loopAccumulator) : transmettre un état entre les tours.

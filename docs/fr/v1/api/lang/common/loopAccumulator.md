---
title: "DCommon.loopAccumulator | référence API Common"
description: "DCommon.loopAccumulator : Répète une fonction synchrone en transmettant un accumulateur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "loop"
  link: "/fr/v1/api/lang/common/loop"
next:
  text: "asyncLoop"
  link: "/fr/v1/api/lang/common/asyncLoop"
---

# loopAccumulator

`DCommon.loopAccumulator` répète une fonction synchrone en faisant circuler un accumulateur. Chaque tour peut produire l’état du suivant ou arrêter la boucle avec un résultat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/loopAccumulator.ts-->
```

## Syntaxe

```ts
export function loopAccumulator<
	GenericAccumulatorFrom extends EligibleLoopAccumulatorFromValue,
	GenericExitOutput extends AnyValue = undefined,
>(
	initialAccumulator: GenericAccumulatorFrom,
	callback: (
		params: LoopAccumulatorParams<LoopAccumulatorFromValue<GenericAccumulatorFrom>>,
	) => LoopAccumulatorResult<LoopAccumulatorFromValue<GenericAccumulatorFrom>, GenericExitOutput>,
): GenericExitOutput;
```

Le type de résultat de la callback représente les signaux retournés par `next` et `exit`. `LoopAccumulatorFromValue` extrait le type choisi avec `loopAccumulatorFrom` ou élargit le type littéral primitif initial.

## Paramètres

- `initialAccumulator` : état du premier tour. Les nombres, chaînes, booléens et bigints peuvent être fournis directement. Pour un état structuré ou un type explicite, utiliser `loopAccumulatorFrom`.
- `callback` : fonction recevant `accumulator`, `count` à partir de `0`, `next` et `exit`. Retourner `next(nouvelAccumulateur)` transmet cet état au tour suivant. Retourner `exit(valeur)` termine la boucle.

## Valeur de retour

Retourne la valeur passée à `exit`, qui peut être différente de l’accumulateur. Sans `exit`, la boucle ne se termine pas.

## Voir aussi

- [DCommon.loopAccumulatorFrom](/fr/v1/api/lang/common/loopAccumulatorFrom) : préparer un état structuré.

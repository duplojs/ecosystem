---
title: "DCommon.asyncLoopAccumulator | référence API Common"
description: "DCommon.asyncLoopAccumulator : Répète une fonction asynchrone en transmettant un accumulateur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncLoop"
  link: "/fr/v1/api/lang/common/asyncLoop"
next:
  text: "loopAccumulatorFrom"
  link: "/fr/v1/api/lang/common/loopAccumulatorFrom"
---

# asyncLoopAccumulator

`DCommon.asyncLoopAccumulator` répète une fonction asynchrone en transmettant un accumulateur entre les tours. Chaque tour attend la fin du précédent.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/asyncLoopAccumulator.ts-->
```

## Syntaxe

```ts
export function asyncLoopAccumulator<
	GenericAccumulatorFrom extends EligibleLoopAccumulatorFromValue,
	GenericExitOutput extends AnyValue = undefined,
>(
	initialAccumulator: GenericAccumulatorFrom,
	callback: (
		params: LoopAccumulatorParams<LoopAccumulatorFromValue<GenericAccumulatorFrom>>,
	) => Promise<AsyncLoopAccumulatorResult<LoopAccumulatorFromValue<GenericAccumulatorFrom>, GenericExitOutput>>,
): Promise<GenericExitOutput>;
```

Le type de résultat de la callback représente les signaux retournés par `next` et `exit`. `LoopAccumulatorFromValue` extrait le type choisi avec `loopAccumulatorFrom` ou élargit le type littéral primitif initial.

## Paramètres

- `initialAccumulator` : état du premier tour. Les nombres, chaînes, booléens et bigints peuvent être fournis directement. Pour un état structuré ou un type explicite, utiliser `loopAccumulatorFrom`.
- `callback` : fonction asynchrone recevant `accumulator`, `count` à partir de `0`, `next` et `exit`. Retourner `next(nouvelAccumulateur)` transmet cet état au tour suivant. Retourner `exit(valeur)` termine la boucle.

## Valeur de retour

Retourne une promesse de la valeur passée à `exit`, qui peut être différente de l’accumulateur. Un rejet de la callback rejette cette promesse. Sans `exit` ni rejet, la boucle ne se termine pas.

## Voir aussi

- [DCommon.loopAccumulatorFrom](/fr/v1/api/lang/common/loopAccumulatorFrom) : préparer un état structuré.
